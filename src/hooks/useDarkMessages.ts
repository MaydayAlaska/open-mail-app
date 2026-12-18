import { useEffect, useState } from 'react';

const themeIsDark = () => document.documentElement.getAttribute('data-theme') === 'dark';

/** Il tema chiesto ai messaggi: lo scrivono `useTheme` e le impostazioni sulla radice. */
const darkWanted = () => themeIsDark() && document.documentElement.getAttribute('data-dark-messages') !== 'off';

/** Rilegge `read` ogni volta che cambiano gli attributi del tema sulla radice. */
function useRootAttributes(read: () => boolean) {
  const [value, setValue] = useState(read);
  useEffect(() => {
    const update = () => setValue(read());
    const watch = new MutationObserver(update);
    watch.observe(document.documentElement, { attributeFilter: ['data-theme', 'data-dark-messages'] });
    update();
    return () => watch.disconnect();
  }, [read]);
  return value;
}

/** I messaggi si mostrano con lo sfondo scuro (tema scuro e impostazione «Sfondi scuri» attivi). */
export const useDarkMessages = () => useRootAttributes(darkWanted);

/** L'app è in tema scuro. */
export const useDarkTheme = () => useRootAttributes(themeIsDark);
