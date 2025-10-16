// eslint-disable-next-line @typescript-eslint/no-explicit-any
export function debounce<F extends (...args: any[]) => void>(
  fn: F,
  delay = 1000
): (...args: Parameters<F>) => void {
  let timerId: ReturnType<typeof setTimeout> | null = null;

  return (...args: Parameters<F>) => {
    if (timerId !== null) {
      clearTimeout(timerId);
    }

    timerId = setTimeout(() => {
      fn(...args);
      timerId = null;
    }, delay);
  };
}
