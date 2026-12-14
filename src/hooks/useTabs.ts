import { useEffect, useState } from 'react';
import type { Place } from './useHistory';

/** Pannelli: ognuno ricorda casella e messaggio; quello aperto segue ciò che si guarda. */
export function useTabs(current: Place, go: (place: Place) => void) {
  const [state, setState] = useState<{ tabs: { id: number; place: Place }[]; active: number }>({
    tabs: [{ id: 0, place: current }],
    active: 0,
  });

  useEffect(() => {
    setState((s) => ({
      ...s,
      tabs: s.tabs.map((t) => (t.id === s.active ? { ...t, place: current } : t)),
    }));
  }, [current.mailbox, current.accountId, current.messageId]);

  const select = (id: number) => {
    const tab = state.tabs.find((t) => t.id === id);
    if (!tab || id === state.active) return;
    setState((s) => ({ ...s, active: id }));
    go(tab.place);
  };

  return {
    tabs: state.tabs,
    active: state.active,
    select,
    add: () =>
      setState((s) => {
        const id = Math.max(...s.tabs.map((t) => t.id)) + 1;
        return { tabs: [...s.tabs, { id, place: current }], active: id };
      }),
    close: (id: number) => {
      const rest = state.tabs.filter((t) => t.id !== id);
      if (rest.length === 0) return;
      const next = id === state.active ? rest[rest.length - 1] : undefined;
      setState({ tabs: rest, active: next?.id ?? state.active });
      if (next) go(next.place);
    },
  };
}
