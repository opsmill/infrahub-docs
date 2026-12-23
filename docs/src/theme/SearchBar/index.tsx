import React, { useContext, useEffect, useState, type ReactElement } from 'react';

import { KapaContext } from '../kapa';

export default function SearchBar(): ReactElement {
  const open = useContext(KapaContext);
  const [isMac, setIsMac] = useState(true);

  useEffect(() => {
    setIsMac(/Mac|iPhone|iPad/.test(navigator.platform ?? ''));
    const onKeyDown = (event: KeyboardEvent) => {
      if (
        !event.defaultPrevented && !event.shiftKey && !event.altKey &&
        (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k' &&
        typeof window.Kapa?.open === 'function'
      ) {
        event.preventDefault();
        open({ mode: 'search' });
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open]);

  return (
    <button
      type="button"
      className="kapa-search-button"
      aria-label="Search the documentation"
      onClick={() => open({ mode: 'search' })}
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
