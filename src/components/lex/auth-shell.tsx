import { Logo, SimBadge } from "./bits";

export function AuthShell({ title, desc, children }: { title: string; desc: string; children: React.ReactNode }) {
  return (
    <div className="relative grid min-h-screen place-items-center px-4 py-12">
      <div className="absolute inset-0 bg-hero" />
      <div className="relative w-full max-w-sm">
        <div className="mb-8 flex justify-center"><Logo /></div>
        <div className="rounded-xl border bg-card/80 p-6 shadow-panel backdrop-blur-md">
          <h1 className="text-xl font-semibold tracking-tight">{title}</h1>
          <p className="mt-1 text-sm text-muted-foreground">{desc}</p>
          <div className="mt-6">{children}</div>
        </div>
        <p className="mt-4 flex items-center justify-center gap-2 text-center text-xs text-muted-foreground">Demo mode — accounts are local to this browser <SimBadge /></p>
      </div>
    </div>
  );
}

export function Field({ id, label, error, children }: { id: string; label: string; error?: string | undefined; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label htmlFor={id} className="text-sm font-medium">{label}</label>
      {children}
      {error && <p className="text-xs text-destructive">{error}</p>}
    </div>
  );
}

export const emailOk = (e: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e);
