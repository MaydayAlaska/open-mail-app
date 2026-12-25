import React, { createContext, useContext } from 'react';
import type { LucideProps } from 'lucide-react';
import { APP_ICONS, AppIconDef, AppIconId } from '../data/appIcons';

/** Le icone del pacchetto scelto (`id` → data URL); vuoto con i set di serie. */
const CustomIcons = createContext<Readonly<Record<string, string>>>({});

export const AppIconsProvider = CustomIcons.Provider;

interface AppIconProps extends Omit<LucideProps, 'ref'> {
  id: AppIconId;
  /** Quello che si mostra se né il pacchetto né l'app hanno un'icona per `id`. */
  children?: React.ReactNode;
}

/**
 * Un'icona dell'app: quella del pacchetto personalizzato se la fornisce (o se fornisce quella di
 * ripiego), altrimenti quella di serie. Le icone del pacchetto prendono il colore del testo
 * (`color`), come le altre.
 */
export const AppIcon: React.FC<AppIconProps> = ({ id, children, size = 24, color, style, className, ...rest }) => {
  const custom = useContext(CustomIcons);
  const def: AppIconDef = APP_ICONS[id];
  const classes = [className, def.mirrored && 'icon-mirrored'].filter(Boolean).join(' ') || undefined;
  const src = custom[id] ?? (def.fallback ? custom[def.fallback] : undefined);

  if (src) {
    const px = typeof size === 'number' ? `${size}px` : size;
    return (
      <span
        className={`app-icon-mask${classes ? ` ${classes}` : ''}`}
        style={{ width: px, height: px, WebkitMaskImage: `url(${src})`, maskImage: `url(${src})`, color, ...style }}
        aria-hidden="true"
        onAnimationIteration={rest.onAnimationIteration as unknown as React.AnimationEventHandler<HTMLSpanElement>}
      />
    );
  }
  if (!def.lucide) return <>{children}</>;
  const Icon = def.lucide;
  return <Icon size={size} color={color} style={style} className={classes} {...rest} />;
};
