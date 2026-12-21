import React, { useEffect, useState, type ReactElement } from 'react';

// Navbar search button that opens the Kapa modal on its search tab. Kapa
// serves both keyword search and Ask AI (the floating pill in src/theme/Root.tsx
// opens the same modal on the AI tab). This replaces Algolia DocSearch.

function openKapaSearch(): void {
  (window as any).Kapa?.open({ mode: 'search' });
}

export default function SearchBar(): ReactElement {
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform ?? ''));
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k') {
        event.preventDefault();
        openKapaSearch();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  return (
    <button
      type="button"
      className="kapa-search-button"
      aria-label="Search the documentation"
      onClick={openKapaSearch}
    >
      <svg
        className="kapa-search-button__icon"
        width="16"
        height="16"
        viewBox="0 0 20 20"
        aria-hidden="true"
      >
        <path
          d="M14.386 14.386l4.088 4.088-4.088-4.088A7.533 7.533 0 113.733 3.733a7.533 7.533 0 0110.653 10.653z"
          stroke="currentColor"
          fill="none"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
      <span className="kapa-search-button__label">Search</span>
      <kbd className="kapa-search-button__kbd">{isMac ? '⌘K' : 'Ctrl K'}</kbd>
    </button>
  );
}
