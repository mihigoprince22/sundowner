import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <div className="header-sunlit flex min-h-[70svh] flex-col items-center justify-center px-5 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.16em] text-ember">
        404 · Page Not Found
      </p>
      <h1 className="mt-3 font-display text-4xl font-bold tracking-[-0.02em] text-espresso sm:text-5xl">
        This table isn&apos;t set yet.
      </h1>
      <p className="mt-4 max-w-[44ch] text-base leading-[1.55] text-muted">
        The page you&apos;re looking for isn&apos;t here — but the Kimihurura
        grill is warm and the full menu is right next door.
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-3">
        <Button href="/" variant="outline">
          Back Home
        </Button>
        <Button href="/menu" variant="amber">
          Explore Menu
        </Button>
      </div>
    </div>
  );
}
