import type { it } from './it';

/** Un testo, con segnaposto `{nome}`; al plurale sceglie la forma in base al parametro `count`. */
export type Message = string | { one: string; other: string };

export type MessageKey = keyof typeof it;

export type Dictionary = Record<MessageKey, Message>;
