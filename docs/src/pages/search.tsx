import React, { useContext, useEffect, type ReactElement } from 'react';
import Head from '@docusaurus/Head';
import { useLocation } from '@docusaurus/router';
import Layout from '@theme/Layout';
import { KapaContext } from '../theme/kapa';

/** Preserve bookmarked DocSearch URLs, including their original query. */
export default function SearchPage(): ReactElement {
  const { search } = useLocation();
  const query = new URLSearchParams(search).get('q') ?? '';
  const open = useContext(KapaContext);

  useEffect(() => {
    open({ mode: 'search', query });
  }, [open, query]);

  return (
    <Layout title="Search the documentation">
      {/* The page has no content of its own: keep it out of search engines and the sitemap. */}
      <Head>
        <meta name="robots" content="noindex, follow" />
      </Head>
      <main className="container margin-vert--lg">
        <h1>Search the documentation</h1>
        <button
          type="button"
          className="button button--primary"
          onClick={() => open({ mode: 'search', query })}
        >
          Open search
        </button>
      </main>
    </Layout>
  );
}
