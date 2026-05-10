import { Suspense, lazy } from 'react';

const FederatedQuoteBuilder = lazy(() => import('mobileApp/FederatedQuoteBuilder'));

export function App() {
  return (
    <main style={styles.page}>
      <section style={styles.hero}>
        <p style={styles.kicker}>Web host</p>
        <h1 style={styles.title}>Module federation host loading an Expo UI module</h1>
        <p style={styles.copy}>
          The card below is rendered from the Expo app and consumed here as a remote module.
        </p>
      </section>

      <section style={styles.remoteSection}>
        <Suspense fallback={<div style={styles.loading}>Loading remote component…</div>}>
          <FederatedQuoteBuilder />
        </Suspense>
      </section>
    </main>
  );
}

const styles: Record<string, React.CSSProperties> = {
  page: {
    alignItems: 'center',
    background: 'radial-gradient(circle at top, #f3e8d4 0%, #f4efe5 35%, #dbe6ef 100%)',
    color: '#0f172a',
    display: 'flex',
    fontFamily: 'Avenir Next, Segoe UI, sans-serif',
    minHeight: '100vh',
    padding: '48px 20px',
  },
  hero: {
    marginBottom: '24px',
    maxWidth: '720px',
    textAlign: 'center',
  },
  kicker: {
    color: '#9a3412',
    fontSize: '12px',
    fontWeight: 700,
    letterSpacing: '0.24em',
    margin: 0,
    textTransform: 'uppercase',
  },
  title: {
    fontSize: 'clamp(2.4rem, 6vw, 4.5rem)',
    lineHeight: 1,
    margin: '12px 0 16px',
  },
  copy: {
    color: '#334155',
    fontSize: '1.05rem',
    lineHeight: 1.6,
    margin: 0,
  },
  remoteSection: {
    maxWidth: '720px',
    width: '100%',
  },
  loading: {
    background: 'rgba(255,255,255,0.75)',
    borderRadius: '28px',
    padding: '32px',
    textAlign: 'center',
  },
};