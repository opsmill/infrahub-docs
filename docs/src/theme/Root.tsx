import React, {type ReactNode} from 'react';

import { KapaContext, useKapaLauncher } from './kapa';

// Floating "Ask AI" pill that opens the Kapa widget. Kapa's own launcher is hidden
// (data-launcher-button-hidden) because its logo-over-label layout can't be restyled
// into a horizontal pill from the outside. Styles live in src/css/custom.css.
export default function Root({children}: {children: ReactNode}): ReactNode {
  const { open, pending, failed, dismiss } = useKapaLauncher();
  return (
    <KapaContext.Provider value={open}>
      {children}
      {(pending || failed) && (
        <div className="kapa-status">
          <span role="status">
            {failed
              ? 'Search and Ask AI could not load. Check your connection or content blocker and reload.'
              : 'Loading ' + (pending?.mode === 'ai' ? 'Ask AI' : 'search') + '…'}
          </span>
          <button type="button" className="button button--secondary" onClick={dismiss}>
            {failed ? 'Dismiss' : 'Cancel'}
          </button>
        </div>
      )}
      <button
        type="button"
        className="kapa-launcher"
        aria-label="Ask AI"
        onClick={() => open({ mode: 'ai' })}
      >
        <img
          className="kapa-launcher__logo"
          src="https://avatars.githubusercontent.com/u/118297816?s=200&v=4"
          alt=""
          width={22}
          height={22}
        />
        <span>Ask AI</span>
      </button>
    </KapaContext.Provider>
  );
}
