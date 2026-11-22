import type { YearRecord } from '@eyd/data';
import { Stack, useRouter } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  FlatList,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getYears } from '@/src/api';
import { ink } from '@/src/theme';

export default function Index() {
  const router = useRouter();
  const [years, setYears] = useState<YearRecord[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);
  const [refreshing, setRefreshing] = useState(false);

  const load = useCallback(async (isRefresh = false) => {
    const controller = new AbortController();
    if (isRefresh) setRefreshing(true);
    else setLoading(true);
    setError(null);
    try {
      const data = await getYears(controller.signal);
      setYears(data);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'unknown error');
    } finally {
      setLoading(false);
      setRefreshing(false);
    }
    return () => controller.abort();
  }, []);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) {
    return (
      <View style={styles.center}>
        <ActivityIndicator color={ink.seal} />
        <Text style={styles.note}>RECOVERING INDEX…</Text>
      </View>
    );
  }

  if (error) {
    return (
      <View style={styles.center}>
        <Text style={styles.eyebrow}>EXCAVATION UNAVAILABLE</Text>
        <Text style={styles.note}>The API did not respond: {error}</Text>
        <Pressable style={styles.button} onPress={() => void load()}>
          <Text style={styles.buttonText}>RETRY</Text>
        </Pressable>
      </View>
    );
  }

  const range = years.length ? `${years[0]!.year}—${years[years.length - 1]!.year}` : '';

  return (
    <View style={styles.root}>
      <Stack.Title>Site Index</Stack.Title>
      <View style={styles.head}>
        <Text style={styles.eyebrow}>CULTURAL ARCHAEOLOGY</Text>
        <Text style={styles.yearRange}>{range}</Text>
        <Text style={styles.note}>An index of the years that shaped us. Choose a site to excavate.</Text>
      </View>
      <FlatList
        data={years}
        keyExtractor={(y) => String(y.year)}
        refreshControl={<RefreshControl refreshing={refreshing} onRefresh={() => void load(true)} tintColor={ink.seal} />}
        renderItem={({ item }) => (
          <Pressable
            style={({ pressed }) => [styles.row, pressed && styles.rowPressed]}
            onPress={() => router.push({ pathname: '/[year]', params: { year: String(item.year) } })}
          >
            <Text style={styles.rowYear}>{item.year}</Text>
            <View style={styles.rowMid}>
              <Text style={styles.rowSeal}>{item.seal}</Text>
              <Text style={styles.rowTitle} numberOfLines={1}>{item.title}</Text>
            </View>
            <Text style={styles.rowCount}>{String(item.finds.length).padStart(2, '0')}</Text>
          </Pressable>
        )}
        ItemSeparatorComponent={() => <View style={styles.separator} />}
        ListFooterComponent={<Text style={styles.footer}>{years.length} SITES / EACH YEAR DEFINED</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: ink.paper, paddingHorizontal: 16 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, backgroundColor: ink.paper },
  head: { paddingVertical: 18, gap: 4 },
  eyebrow: { fontFamily: 'Courier', fontSize: 11, letterSpacing: 1.4, color: ink.inkMuted },
  yearRange: { fontFamily: 'Georgia', fontSize: 34, color: ink.ink },
  note: { fontFamily: 'Georgia', fontSize: 14, lineHeight: 20, color: ink.inkSecondary, textAlign: 'center' },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 12 },
  rowPressed: { opacity: 0.55 },
  rowYear: { fontFamily: 'Georgia', fontSize: 26, color: ink.ink, width: 60 },
  rowMid: { flex: 1, gap: 2 },
  rowSeal: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1, color: ink.seal },
  rowTitle: { fontFamily: 'Georgia', fontSize: 14, color: ink.inkSecondary },
  rowCount: { fontFamily: 'Courier', fontSize: 12, color: ink.inkMuted },
  separator: { height: 1, backgroundColor: ink.rule },
  button: { paddingHorizontal: 20, paddingVertical: 10, borderWidth: 1, borderColor: ink.seal },
  buttonText: { fontFamily: 'Courier', fontSize: 12, letterSpacing: 1, color: ink.seal },
  footer: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1, color: ink.inkMuted, textAlign: 'center', paddingVertical: 24 },
});
