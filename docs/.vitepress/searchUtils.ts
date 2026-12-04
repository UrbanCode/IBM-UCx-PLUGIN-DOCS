export function indexTokenize(text: string): string[] {
  return text.split(/\s+/).filter(Boolean);
}

export function searchTokenize(text: string): string[] {
  text = text.trim()
  if (text.startsWith('"') && text.endsWith('"')) {
    text = text.slice(1, -1);
  }

  if (text.startsWith("'") && text.endsWith("'")) {
    text = text.slice(1, -1);
  }

  return text.split(/\s+/).filter(Boolean);
}

export function filterSearchByProduct(result: { id: string }): boolean {
  if (typeof window === 'undefined') {
    return true;
  }

  // Keep this callback self-contained: VitePress serializes it for the client.
  const productPath = window.location.pathname.match(/^(.*?\/)(UCB|UCD|UCR|UCV)(?=\/|$)/);
  if (!productPath) {
    return true;
  }

  return result.id.startsWith(`${productPath[1]}${productPath[2]}/`);
}
