/** Un `%` scritto male resta com'è, invece di far fallire tutto il collegamento. */
const decode = (text: string) => {
  try {
    return decodeURIComponent(text);
  } catch {
    return text;
  }
};

/** I campi di un collegamento `mailto:`. */
export function parseMailto(url: string) {
  const [to, query = ''] = url.slice(7).split('?');
  const params = new Map(
    query.split('&').map((pair) => {
      const [key, value = ''] = pair.split('=');
      return [key.toLowerCase(), decode(value)] as const;
    })
  );
  return {
    to: decode(to),
    cc: params.get('cc'),
    bcc: params.get('bcc'),
    subject: params.get('subject'),
    body: params.get('body'),
  };
}
