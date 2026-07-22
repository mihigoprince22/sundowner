import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="hero-glow flex min-h-[70svh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs font-bold uppercase tracking-[0.3em] text-gold">404</p>
      <h1 className="mt-3 font-display text-4xl font-semibold sm:text-5xl">
        This table doesn&apos;t exist.
      </h1>
      <p className="mt-4 max-w-[40ch] text-cream-2/85">
        The page you&apos;re after isn&apos;t here — but the grill is going and the
        menu&apos;s this way.
      </p>
      <div className="mt-8 flex gap-3">
        <Button href="/" variant="outline">
          Back home
        </Button>
        <Button href="/menu" variant="gold">
          See the menu
        </Button>
      </div>
    </div>
  );
}
