/** Initialize all guide rows together, once schedules arrive. A user-chosen zero stays zero. */
export function initialTimelineOffset(state: { initialized: boolean }, programmes: { start: number }[], from: number): number | null {
  if (state.initialized || !programmes.length) return null;
  state.initialized = true;
  const first = programmes.reduce((earliest, programme) => Math.min(earliest, programme.start), Infinity);
  return Math.max(0, Math.floor((first - from) / 1800000) * 170);
}
