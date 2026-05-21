/**
 * Homepage loading state. Renders briefly while server-side data fetches
 * (latest sermon + upcoming events) resolve. Matches the editorial aesthetic —
 * no spinner, just held space and a quiet status line.
 */
export default function HomeLoading() {
  return (
    <section className="min-h-[100dvh] grain bg-bone text-ink flex items-center justify-center px-6">
      <div className="text-center">
        <p className="eyebrow text-gilt mb-8">Grace Bible Church</p>
        <p className="font-display italic text-display text-ink-mute leading-none">
          one moment
        </p>
        <div className="editorial-rule mx-auto mt-10 max-w-[6rem]" />
        <p className="font-body text-micro text-ink-mute tracking-[0.04em] uppercase mt-6">
          Loading
        </p>
      </div>
    </section>
  );
}
