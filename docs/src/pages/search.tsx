import React, { useContext, useEffect, type ReactElement } from 'react';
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
