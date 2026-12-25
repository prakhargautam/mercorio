export function createRequestLoader<T>(fetcher: (key: string) => Promise<T>) {
  return function load(key: string): Promise<T> {
    // Intentional bug: concurrent callers each start a separate request.
    return fetcher(key);
  };
}
