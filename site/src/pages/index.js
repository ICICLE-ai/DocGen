import React from 'react';
import Layout from '@theme/Layout';
import Link from '@docusaurus/Link';
import Head from '@docusaurus/Head';
import useBaseUrl from '@docusaurus/useBaseUrl';
import useDocusaurusContext from '@docusaurus/useDocusaurusContext';
import { usePluginData } from '@docusaurus/useGlobalData';
import styles from './index.module.css';

// The four Diátaxis page kinds every project can have (https://diataxis.fr/).
const KINDS = [
  { title: 'Tutorials', text: 'Learn by doing: guided lessons that take you from zero to a working result.' },
  { title: 'How-to guides', text: 'Steps for a specific task, for when you already know what you need.' },
  { title: 'Reference', text: 'Exact facts: options, commands, APIs and configuration.' },
  { title: 'Explanation', text: 'Background and design: why the project works the way it does.' },
];

// Default Docusaurus look: a primary-coloured hero, then one simple row of cards.
// The project list lives on /docs (All projects) and in the sidebar; tags on /docs/tags.
export default function Home() {
  const { siteConfig } = useDocusaurusContext();
  const { repos = [] } = usePluginData('docgen') || {};
  const single = repos.length === 1;
  const { description, heroTitle, heroText, banner, hasApis } = siteConfig.customFields;
  const bannerUrl = useBaseUrl(banner || '/');
  const heroStyle = banner ? { backgroundImage: `linear-gradient(rgba(15,23,42,.65), rgba(15,23,42,.65)), url(${/^https?:/.test(banner) ? banner : bannerUrl})` } : undefined;

  return (
    <Layout title="Home" description={description}>
      <Head>
        <meta property="og:type" content="website" />
      </Head>
      <header className={`hero hero--primary ${styles.hero}${banner ? ` ${styles.heroBanner}` : ''}`} style={heroStyle}>
        <div className="container">
          <h1 className="hero__title">{heroTitle}</h1>
          {heroText && <p className="hero__subtitle">{heroText}</p>}
          {repos.length === 0 ? (
            <p>
              No documentation yet. Run <code>npm run ingest</code> to fetch it from GitHub.
            </p>
          ) : (
            <div className={styles.actions}>
              <Link className="button button--secondary button--lg" to={single ? `/${repos[0].versions[0].route}` : '/docs'}>
                {single ? 'Read the documentation' : 'Browse the documentation'}
              </Link>
              {hasApis && (
                <Link className="button button--outline button--secondary button--lg" to="/apis">
                  Explore the APIs
                </Link>
              )}
              {!single && (
                <Link className="button button--outline button--secondary button--lg" to="/docs/tags">
                  Browse by tag
                </Link>
              )}
            </div>
          )}
        </div>
      </header>
      {repos.length > 0 && (
        <main className="container margin-vert--xl">
          <div className="row">
            {KINDS.map((k) => (
              <div key={k.title} className="col col--3 margin-bottom--lg">
                <h3>{k.title}</h3>
                <p className={styles.kindText}>{k.text}</p>
              </div>
            ))}
          </div>
        </main>
      )}
    </Layout>
  );
}
