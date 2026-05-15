/**
 * Atmosphere — fixed background layers (grain, ambient glow, gridlines).
 * Pure presentation. No client logic needed.
 */
export default function Atmosphere() {
  return (
    <>
      <div className="fx-ambient" aria-hidden="true" />
      <div className="fx-gridlines" aria-hidden="true" />
      <div className="fx-grain" aria-hidden="true" />
    </>
  );
}
