import { useEffect } from 'react';

/** La versione dell'interfaccia è solo una questione di stile: la legge `styles/ui27.css`. */
export function useUiStyle(style: '12.7' | '27.2') {
  useEffect(() => {
    document.documentElement.setAttribute('data-ui', style);
  }, [style]);
}
