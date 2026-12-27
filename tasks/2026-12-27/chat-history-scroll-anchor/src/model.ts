export function scrollAfterPrepend(previousTop: number, previousHeight: number, nextHeight: number): number {
  // Intentional bug: prepended messages push the visible conversation down.
  return previousTop;
}
