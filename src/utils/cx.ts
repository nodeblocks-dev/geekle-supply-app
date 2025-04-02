export function cx(...classes: (string | boolean | undefined | null | {[key: string]: boolean})[]): string {
  return classes
    .flat()
    .filter(Boolean)
    .map(entry => {
      if (typeof entry === 'string') return entry;
      if (entry && typeof entry === 'object') {
        return Object.entries(entry)
          .filter(([, value]) => Boolean(value))
          .map(([key]) => key)
          .join(' ');
      }
      return '';
    })
    .join(' ')
    .trim();
}

export default cx;
