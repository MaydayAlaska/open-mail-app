import { useEffect, useRef, useState } from 'react';
import type { MailboxId } from '../types';

export interface Place {
  mailbox: MailboxId;
  accountId: string | null;
  messageId: string | null;
}

const same = (a: Place, b: Place) =>
  a.mailbox === b.mailbox && a.accountId === b.accountId && a.messageId === b.messageId;

/** «Indietro» e «Avanti» tra i messaggi e le caselle visitati. */
export function useHistory(current: Place, go: (place: Place) => void) {
  const [state, setState] = useState<{ places: Place[]; at: number }>({ places: [], at: -1 });
  const moving = useRef<Place | null>(null);

  useEffect(() => {
    setState((s) => {
      const here = s.places[s.at];
      if (here && same(here, current)) return s;
      // Si sta tornando su un posto già in elenco: non è una visita nuova.
      if (moving.current && same(moving.current, current)) return s;
      moving.current = null;
      const places = [...s.places.slice(0, s.at + 1), current].slice(-50);
      return { places, at: places.length - 1 };
    });
  }, [current.mailbox, current.accountId, current.messageId]);

  const step = (by: number) => {
    const place = state.places[state.at + by];
    if (!place) return;
    moving.current = place;
    setState((s) => ({ ...s, at: s.at + by }));
    go(place);
  };

  return {
    back: state.at > 0 ? () => step(-1) : undefined,
    forward: state.at < state.places.length - 1 ? () => step(1) : undefined,
  };
}
