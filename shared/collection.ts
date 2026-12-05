export const exhibits = [
  { name: 'The burnt toast', icon: '🍞', note: 'Bread, carbon, a meeting that ran over.' },
  {
    name: 'The lone sock',
    icon: '🧦',
    note: 'Cotton. Its companion was last seen before a rinse cycle.',
  },
  {
    name: 'The broken pencil',
    icon: '✏️',
    note: 'Graphite fractured seconds before the final answer.',
  },
  {
    name: 'The melted scoop',
    icon: '🍨',
    note: 'Vanilla and the consequences of a long phone call.',
  },
  { name: 'The bent key', icon: '🗝️', note: 'Brass, turned confidently in the wrong lock.' },
];
export function validCollection(value: unknown): value is number[] {
  return (
    Array.isArray(value) &&
    value.length === 3 &&
    new Set(value).size === 3 &&
    value.every((i) => Number.isInteger(i) && i >= 0 && i < exhibits.length)
  );
}
