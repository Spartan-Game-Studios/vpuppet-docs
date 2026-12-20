/** Page titles read "<page> · VPuppet". */
export function pageMeta(title: string, description?: string) {
  return [{ title: `${title} · VPuppet` }, ...(description ? [{ name: 'description', content: description }] : [])];
}
