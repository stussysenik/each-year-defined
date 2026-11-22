import type { Find } from '@eyd/data';
import { Stack, useLocalSearchParams } from 'expo-router';
import { useCallback, useEffect, useState } from 'react';
import {
  ActivityIndicator,
  Linking,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import { getYear } from '@/src/api';
import { DOMAIN_COLORS, ink } from '@/src/theme';
import type { YearRecord } from '@eyd/data';

function FindCard({ find, index }: { find: Find; index: number }) {
  return (
    <View style={styles.card}>
      <View style={styles.cardHead}>
        <Text style={[styles.tag, { color: DOMAIN_COLORS[find.domain] ?? ink.seal }]}>{find.domain}</Text>
        <Text style={styles.cardIndex}>{String(index + 1).padStart(2, '0')} / DEPTH</Text>
      </View>
      <Text style={styles.cardTitle}>{find.title}</Text>
      <Text style={styles.cardMeta}>{find.when} · {find.where}</Text>
      <Text style={styles.cardBody}>{find.body}</Text>
      <View style={styles.reading}>
        <Text style={styles.readingLabel}>THEN</Text>
        <Text style={styles.readingText}>{find.why}</Text>
      </View>
      <View style={styles.reading}>
        <Text style={[styles.readingLabel, { color: ink.seal }]}>AFTER</Text>
        <Text style={styles.readingText}>{find.after}</Text>
      </View>
      <Pressable onPress={() => void Linking.openURL(find.source)}>
        <Text style={styles.source}>SOURCE ↗</Text>
      </Pressable>
    </View>
  );
}

export default function YearScreen() {
  const { year } = useLocalSearchParams<{ year: string }>();
  const [record, setRecord] = useState<YearRecord | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const load = useCallback(async () => {
    const controller = new AbortController();
    setLoading(true);
    setError(null);
    try {
      setRecord(await getYear(Number(year), controller.signal));
    } catch (e) {
      setError(e instanceof Error ? e.message : 'unknown error');
    } finally {
      setLoading(false);
    }
    return () => controller.abort();
  }, [year]);

  useEffect(() => {
    void load();
  }, [load]);

  if (loading) {
    return <View style={styles.center}><ActivityIndicator color={ink.seal} /></View>;
  }
  if (error || !record) {
    return (
      <View style={styles.center}>
        <Text style={styles.eyebrow}>EXCAVATION UNAVAILABLE</Text>
        <Text style={styles.note}>{error ?? 'No record'}</Text>
        <Pressable style={styles.button} onPress={() => void load()}>
          <Text style={styles.buttonText}>RETRY</Text>
        </Pressable>
      </View>
    );
  }

  return (
    <ScrollView style={styles.root} contentContainerStyle={styles.content}>
      <Stack.Title>{String(record.year)}</Stack.Title>
      <Text style={styles.eyebrow}>EXCAVATION / SITE {record.year}</Text>
      <Text style={styles.year}>{record.year}</Text>
      <View style={styles.sealBox}><Text style={styles.seal}>{record.seal}</Text></View>
      <Text style={styles.title}>{record.title}</Text>
      <Text style={styles.note2}>{record.note}</Text>
      <View style={styles.rule} />
      <Text style={styles.eyebrow}>STRATA / {record.finds.length} FINDS RECOVERED</Text>
      {record.finds.map((find, i) => <FindCard key={find.id} find={find} index={i} />)}
      <Text style={styles.footer}>{record.year} / EACH YEAR DEFINED</Text>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  root: { flex: 1, backgroundColor: ink.paper },
  content: { padding: 16, paddingBottom: 40 },
  center: { flex: 1, alignItems: 'center', justifyContent: 'center', gap: 12, padding: 24, backgroundColor: ink.paper },
  eyebrow: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1.2, color: ink.inkMuted, marginBottom: 8 },
  year: { fontFamily: 'Georgia', fontSize: 64, color: ink.ink, lineHeight: 70 },
  sealBox: { alignSelf: 'flex-start', borderWidth: 1, borderColor: ink.seal, paddingHorizontal: 10, paddingVertical: 4, marginVertical: 12 },
  seal: { fontFamily: 'Courier', fontSize: 11, letterSpacing: 1.2, color: ink.seal },
  title: { fontFamily: 'Georgia', fontSize: 24, color: ink.ink, lineHeight: 30, marginBottom: 8 },
  note2: { fontFamily: 'Georgia', fontSize: 15, lineHeight: 22, color: ink.inkSecondary },
  rule: { height: 1, backgroundColor: ink.rule, marginVertical: 20 },
  card: { backgroundColor: ink.paperRaised, borderWidth: 1, borderColor: ink.ruleSoft, padding: 14, marginTop: 14 },
  cardHead: { flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' },
  tag: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1.2 },
  cardIndex: { fontFamily: 'Courier', fontSize: 9, letterSpacing: 1, color: ink.inkMuted },
  cardTitle: { fontFamily: 'Georgia', fontSize: 19, color: ink.ink, lineHeight: 24, marginTop: 8 },
  cardMeta: { fontFamily: 'Courier', fontSize: 10, color: ink.inkMuted, marginTop: 4 },
  cardBody: { fontFamily: 'Georgia', fontSize: 14, lineHeight: 21, color: ink.inkSecondary, marginTop: 10 },
  reading: { flexDirection: 'row', gap: 10, marginTop: 12 },
  readingLabel: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1, color: ink.inkSecondary, width: 42 },
  readingText: { flex: 1, fontFamily: 'Georgia', fontSize: 14, lineHeight: 20, color: ink.inkSecondary },
  source: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1, color: ink.seal, marginTop: 14 },
  button: { alignSelf: 'flex-start', paddingHorizontal: 20, paddingVertical: 10, borderWidth: 1, borderColor: ink.seal },
  buttonText: { fontFamily: 'Courier', fontSize: 12, letterSpacing: 1, color: ink.seal },
  note: { fontFamily: 'Georgia', fontSize: 14, color: ink.inkSecondary, textAlign: 'center' },
  footer: { fontFamily: 'Courier', fontSize: 10, letterSpacing: 1, color: ink.inkMuted, textAlign: 'center', marginTop: 28 },
});
