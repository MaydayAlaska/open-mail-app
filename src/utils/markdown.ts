function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

/**
 * Lightweight, XSS-safe Markdown-to-HTML converter for email composition preview.
 */
export function renderMarkdownToHtml(src: string): string {
  // Il carattere NUL è riservato ai segnaposto dei link.
  const escaped = escapeHtml(src.replace(/\0/g, ''));
  const lines = escaped.split('\n');
  const out: string[] = [];
  let inList = false;

  const formatText = (text: string) =>
    text
      .replace(/`([^`]+)`/g, '<code>$1</code>')
      .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
      .replace(/\*([^*]+)\*/g, '<em>$1</em>');

  // I link vengono messi da parte, così la formattazione non altera l'URL.
  const formatInline = (line: string) => {
    const links: string[] = [];
    const marked = line.replace(
      /\[([^\]]+)\]\((https?:\/\/[^\s)]+)\)/g,
      (_match, label: string, url: string) => {
        links.push(
          `<a href="${url}" target="_blank" rel="noreferrer">${formatText(label)}</a>`
        );
        return `\0${links.length - 1}\0`;
      }
    );
    return formatText(marked).replace(/\0(\d+)\0/g, (_match, i) => links[Number(i)]);
  };

  for (const raw of lines) {
    const line = raw.trimEnd();
    if (/^[-*]\s+/.test(line)) {
      if (!inList) {
        out.push('<ul>');
        inList = true;
      }
      out.push(`<li>${formatInline(line.replace(/^[-*]\s+/, ''))}</li>`);
      continue;
    }

    if (inList) {
      out.push('</ul>');
      inList = false;
    }

    if (line.startsWith('### ')) {
      out.push(`<h3>${formatInline(line.slice(4))}</h3>`);
    } else if (line.startsWith('## ')) {
      out.push(`<h2>${formatInline(line.slice(3))}</h2>`);
    } else if (line.startsWith('# ')) {
      out.push(`<h1>${formatInline(line.slice(2))}</h1>`);
    } else if (line.startsWith('&gt; ')) {
      out.push(`<blockquote>${formatInline(line.slice(5))}</blockquote>`);
    } else if (line === '') {
      out.push('<br />');
    } else {
      out.push(`<p>${formatInline(line)}</p>`);
    }
  }

  if (inList) out.push('</ul>');
  return out.join('');
}
