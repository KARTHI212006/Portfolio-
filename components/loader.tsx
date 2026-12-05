/**
 * Non-blocking load indicator: a 2px signal bar that sweeps once and disappears.
 * Pure CSS — no JavaScript, never covers content, cannot get stuck.
 */
export default function Loader() {
  return <div aria-hidden="true" className="loader" />;
}
