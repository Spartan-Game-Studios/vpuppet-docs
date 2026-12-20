import { use } from 'react';

/*
 * Page bodies are loaded lazily. A route's clientLoader preloads the page it is
 * about to show (preloadBody), so navigating never flashes an empty page; the
 * first, prerendered page keeps its HTML on screen while its code loads.
 */
type Lazy<T> = { load: () => Promise<T> };

const loaded = new WeakMap<object, unknown>();

export async function preloadBody<T>(entry: Lazy<T>): Promise<void> {
  if (!loaded.has(entry)) loaded.set(entry, await entry.load());
}

export function useBody<T>(entry: Lazy<T>): T {
  return (loaded.get(entry) as T | undefined) ?? use(entry.load());
}
