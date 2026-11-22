'use client';

import { DOMAINS, type Domain, type Find, type YearRecord } from '@eyd/data';
import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

const pad = (n: number) => String(n).padStart(2, '0');

function FindCard({ find, index }: { find: Find; index: number }) {
  return (
    <article className="find" style={{ ['--i' as string]: index } as React.CSSProperties}>
      <div className="find-index">{find.id}</div>
      <div className="find-main">
        <div className="find-tags">
          <span className="domain-tag">{find.domain}</span>
          <span className="when">{find.when.toUpperCase()}</span>
        </div>
        <h3 className="find-title">{find.title}</h3>
        <div className="find-where">{find.where}</div>
        <p className="find-body">{find.body}</p>
        <div className="find-why">
          <span className="glyph">∴</span>
          <span>
            <b>THEN</b> {find.why}
          </span>
        </div>
        <div className="find-after">
          <span className="glyph">↗</span>
          <span>
            <b>AFTER</b> {find.after}
          </span>
        </div>
      </div>
      <div className="find-depth">
        <span className="find-num">{pad(index + 1)}</span>
        <span>DEPTH</span>
      </div>
    </article>
  );
}

export function Ledger({ years }: { years: YearRecord[] }) {
  const [year, setYear] = useState(years[0]?.year ?? 2000);
  const [domains, setDomains] = useState<readonly Domain[]>([]);
  const dialogRef = useRef<HTMLDialogElement>(null);

  const totalFinds = useMemo(() => years.reduce((n, y) => n + y.finds.length, 0), [years]);
  const maxFinds = useMemo(() => Math.max(1, ...years.map((y) => y.finds.length)), [years]);

  const index = years.findIndex((y) => y.year === year);
  const site = years[index] ?? years[0];

  const visible = useMemo(() => {
    if (!site) return [];
    return domains.length === 0 ? site.finds : site.finds.filter((f) => domains.includes(f.domain));
  }, [site, domains]);

  const present = useMemo(() => {
    if (!site) return [];
    return DOMAINS.filter((d) => site.finds.some((f) => f.domain === d));
  }, [site]);

  const selectYear = useCallback((next: number) => {
    setYear(next);
    setDomains([]);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const toggleDomain = useCallback((domain: Domain) => {
    setDomains((prev) => (prev.includes(domain) ? prev.filter((d) => d !== domain) : [...prev, domain]));
  }, []);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (dialogRef.current?.open) return;
      if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
      const next = years.findIndex((y) => y.year === year) + (event.key === 'ArrowRight' ? 1 : -1);
      if (next < 0 || next >= years.length) return;
      event.preventDefault();
      selectYear(years[next]!.year);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [year, years, selectYear]);

  if (!site || years.length === 0) {
    return <main className="work field-note">No year records available.</main>;
  }

  const range = `${years[0]!.year}—${years[years.length - 1]!.year}`;
  const counts = present.map((domain) => ({
    domain,
    n: site.finds.filter((f) => f.domain === domain).length,
  }));
  const maxCount = Math.max(1, ...counts.map((c) => c.n));

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <div className="registration" aria-hidden="true">
        <i />
        <i />
        <i />
        <i />
      </div>

      <header className="masthead">
        <div className="mark" aria-label="Each Year Defined">
          <span className="mark-top">EACH YEAR</span>
          <span className="mark-bot">
            DEFINED<span className="mark-dot">.</span>
          </span>
        </div>
        <div className="mast-meta">
          CULTURAL ARCHAEOLOGY
          <br />
          AN INDEX OF WHAT SHAPED US
        </div>
        <div className="mast-actions">
          <span className="mono mast-edition">
            VOL. IX &nbsp;/&nbsp; {range}
          </span>
          <button className="mono linkbtn" type="button" onClick={() => dialogRef.current?.showModal()}>
            METHOD <span aria-hidden="true">↗</span>
          </button>
        </div>
      </header>

      <main className="ledger">
        <aside className="rail" aria-label="Site index">
          <div className="rail-head">
            <span>SITE INDEX</span>
            <span>{range}</span>
          </div>
          <div className="site-list" role="list">
            {years.map((y) => {
              const active = y.year === year;
              const depth = Math.round((y.finds.length / maxFinds) * 100);
              return (
                <div className="site-wrap" role="listitem" key={y.year}>
                  <button
                    className={`site${active ? ' is-active' : ''}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => selectYear(y.year)}
                  >
                    <span className="site-year">{y.year}</span>
                    <span className="site-theme">{y.seal}</span>
                    <span className="site-depth" aria-hidden="true">
                      <i style={{ width: `${depth}%` }} />
                    </span>
                  </button>
                </div>
              );
            })}
          </div>

          <div className="domain-block">
            <div className="rail-head">
              <span>DOMAINS</span>
              <button className="mono linkbtn tiny" type="button" onClick={() => setDomains([])}>
                ALL
              </button>
            </div>
            <div className="domain-filters">
              {DOMAINS.map((domain) => {
                const active = domains.includes(domain);
                return (
                  <button
                    key={domain}
                    className={`domain${active ? ' is-active' : ''}`}
                    type="button"
                    aria-pressed={active}
                    onClick={() => toggleDomain(domain)}
                  >
                    {domain}
                  </button>
                );
              })}
            </div>
          </div>
        </aside>

        <section className="work" id="work" aria-live="polite">
          <h2 className="sr-only">Excavation of {site.year}</h2>
          <div className="excavation-head">
            <div className="eyebrow mono">
              EXCAVATION &nbsp;/&nbsp; SITE {pad(index + 1)} / {pad(years.length)}
            </div>
            <h1 className="year-display">{site.year}</h1>
            <div className="seal">{site.seal}</div>
            <h2 className="thesis">{site.title}</h2>
            <p className="field-note">{site.note}</p>
            <div className="head-rule" />
            <div className="head-meta mono">
              DEPOSIT {site.year} &nbsp;·&nbsp; {site.finds.length} FINDS &nbsp;·&nbsp; {present.length} DOMAINS
              &nbsp;·&nbsp; SITE {pad(index + 1)}
            </div>
          </div>

          <div className="strata-head mono">
            <span>STRATA &nbsp;/&nbsp; FINDS RECOVERED</span>
            <span>
              {pad(visible.length)} / {pad(site.finds.length)}
            </span>
          </div>
          {visible.length > 0 ? (
            <div className="strata">
              {visible.map((find, i) => (
                <FindCard key={find.id} find={find} index={i} />
              ))}
            </div>
          ) : (
            <p className="field-note">No finds in the selected domains. Choose ALL to recover the full stratum.</p>
          )}
        </section>

        <aside className="state" aria-label="Excavation ledger">
          <div className="state-top mono">
            EXCAVATION LEDGER
            <br />
            VOL. IX
          </div>

          <div className="stamp" aria-hidden="true">
            <div className="stamp-inner mono">SITE</div>
            <div className="stamp-year">{site.year}</div>
            <div className="stamp-inner mono">EXCAVATED</div>
          </div>

          <div className="stats">
            <div className="stat">
              <div className="stat-label">FINDS</div>
              <div className="stat-value">
                {pad(visible.length)}
                <small>/{pad(site.finds.length)}</small>
              </div>
            </div>
            <div className="stat">
              <div className="stat-label">DOMAINS</div>
              <div className="stat-value">{pad(present.length)}</div>
            </div>
            <div className="stat">
              <div className="stat-label">INDEX</div>
              <div className="stat-value">
                {pad(index + 1)}
                <small>/{pad(years.length)}</small>
              </div>
            </div>
          </div>

          <div className="distribution">
            <div className="dist-title mono">DISTRIBUTION</div>
            {counts.map((c) => {
              const filtered = domains.includes(c.domain);
              const muted = domains.length > 0 && !filtered;
              return (
                <div
                  key={c.domain}
                  className={`dist-row${filtered ? ' is-filtered' : ''}${muted ? ' is-muted' : ''}`}
                >
                  <span className="dist-label">{c.domain}</span>
                  <span className="dist-track">
                    <i style={{ width: `${Math.round((c.n / maxCount) * 100)}%` }} />
                  </span>
                  <span className="dist-n">{c.n}</span>
                </div>
              );
            })}
          </div>

          <div className="legend mono">
            <span>
              <b className="glyph">∴</b> THEN
            </span>
            <span>
              <b className="glyph">↗</b> AFTER
            </span>
          </div>
        </aside>
      </main>

      <footer className="footer mono">
        <span>EACH YEAR DEFINED &nbsp;—&nbsp; AN ARCHAEOLOGY OF THE RECENT PAST</span>
        <span>
          {years.length} SITES / {totalFinds} FINDS
        </span>
      </footer>

      <dialog
        ref={dialogRef}
        className="method"
        onClick={(event) => {
          if (event.target === dialogRef.current) dialogRef.current.close();
        }}
      >
        <button className="method-close mono" type="button" onClick={() => dialogRef.current?.close()}>
          CLOSE ✕
        </button>
        <div className="eyebrow mono">ON METHOD</div>
        <h2 className="method-title">Culture runs on what has been done</h2>
        <p>
          Each year is treated as a dig site. The finds recovered from it — an event, an idea, a song, a machine — are
          the strata of a single twelve-month deposition.
        </p>
        <p>
          Every find carries two readings. <b>THEN</b> is what it meant to the people living through it. <b>AFTER</b> is
          what it set in motion: the deposit it made into the culture that followed. The second is the point. The past
          is not a record of what happened; it is the store of what became possible because of it.
        </p>
        <p>Choose a site from the index. Filter the domains to dig narrower. The arrow keys move between years.</p>
        <div className="method-rule" />
        <div className="method-foot mono">
          {years.length} SITES &nbsp;/&nbsp; {totalFinds} FINDS &nbsp;/&nbsp; {range}
        </div>
      </dialog>
    </>
  );
}
