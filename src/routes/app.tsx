import { createFileRoute, Link, Outlet, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { Bell, BookOpen, FileBarChart, GitCompareArrows, History, LayoutDashboard, Layers, LogOut, Menu, Plus, Search, Settings, FlaskConical } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Sheet, SheetContent, SheetTitle } from "@/components/ui/sheet";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { Logo, SimBadge } from "@/components/lex/bits";
import { actions, useStore } from "@/lib/store";

export const Route = createFileRoute("/app")({
  head: () => ({ meta: [{ title: "Workspace — LexForge" }, { name: "robots", content: "noindex" }] }),
  component: AppLayout,
});

const items = [
  ["/app", "Overview", LayoutDashboard],
  ["/app/new", "New Analysis", Plus],
  ["/app/history", "Analysis History", History],
  ["/app/sources", "Regulatory Frameworks", BookOpen],
  ["/app/matrix", "Conflict Matrix", GitCompareArrows],
  ["/app/architecture", "Architecture Recommendations", Layers],
  ["/app/amendments", "Amendment Simulator", FlaskConical],
  ["/app/reports", "Reports", FileBarChart],
  ["/app/settings", "Settings", Settings],
] as const;

function SideNav({ onNav }: { onNav?: () => void }) {
  return (
    <nav className="flex flex-col gap-0.5 p-3">
      {items.map(([to, label, Icon]) => (
        <Link key={to} to={to} onClick={onNav} activeOptions={{ exact: to === "/app" }} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm text-sidebar-foreground/75 transition-colors hover:bg-sidebar-accent hover:text-sidebar-foreground data-[status=active]:bg-sidebar-accent data-[status=active]:text-sidebar-foreground">
          <Icon className="size-4 shrink-0" /><span className="truncate">{label}</span>
        </Link>
      ))}
    </nav>
  );
}

function AppLayout() {
  const [open, setOpen] = useState(false);
  const [q, setQ] = useState("");
  const nav = useNavigate();
  const user = useStore((s) => s.demoUser);
  const name = user?.name ?? "Demo User";
  return (
    <div className="flex min-h-screen">
      <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col border-r bg-sidebar lg:flex">
        <div className="flex h-16 items-center border-b px-5"><Logo /></div>
        <SideNav />
        <div className="mt-auto p-4"><div className="rounded-lg border bg-background/40 p-3 text-xs text-muted-foreground"><SimBadge /><p className="mt-2">Demo mode: synthetic corpus and rule-based engine. No real law, no AI calls.</p></div></div>
      </aside>
      <Sheet open={open} onOpenChange={setOpen}>
        <SheetContent side="left" className="w-64 bg-sidebar p-0"><SheetTitle className="flex h-16 items-center border-b px-5"><Logo /></SheetTitle><SideNav onNav={() => setOpen(false)} /></SheetContent>
      </Sheet>
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="no-print sticky top-0 z-30 flex h-16 items-center gap-3 border-b bg-background/80 px-4 backdrop-blur-md sm:px-6">
          <Button variant="ghost" size="icon" className="lg:hidden" onClick={() => setOpen(true)} aria-label="Open menu"><Menu /></Button>
          <form className="relative max-w-md flex-1" onSubmit={(e) => { e.preventDefault(); void nav({ to: "/app/sources", search: { q } }); }}>
            <Search className="pointer-events-none absolute left-3 top-1/2 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Search statutes, sections, keywords…" className="pl-9" aria-label="Search statutes" />
          </form>
          <div className="ml-auto flex items-center gap-1">
            <Popover>
              <PopoverTrigger asChild><Button variant="ghost" size="icon" aria-label="Notifications" className="relative"><Bell /><span className="absolute right-2 top-2 size-2 rounded-full bg-accent-cyan" /></Button></PopoverTrigger>
              <PopoverContent align="end" className="w-80 text-sm">
                <p className="font-medium">Notifications</p>
                <ul className="mt-3 space-y-3 text-muted-foreground">
                  <li>SIM-EU PDF updated to v3.0 <span className="block text-xs">Demo data</span></li>
                  <li>SIM-BR DPS not yet ingested — claims cannot be verified <span className="block text-xs">Corpus status</span></li>
                </ul>
              </PopoverContent>
            </Popover>
            <DropdownMenu>
              <DropdownMenuTrigger asChild><Button variant="ghost" className="gap-2 px-2"><span className="grid size-7 place-items-center rounded-full bg-primary/20 text-xs font-semibold text-primary">{name.slice(0, 2).toUpperCase()}</span><span className="hidden text-sm sm:inline">{name}</span></Button></DropdownMenuTrigger>
              <DropdownMenuContent align="end">
                <DropdownMenuLabel>{user?.email ?? "Not signed in (demo)"}</DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuItem asChild><Link to="/app/settings">Settings</Link></DropdownMenuItem>
                <DropdownMenuItem onClick={() => { actions.signOut(); void nav({ to: "/" }); }}><LogOut />Sign out</DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>
        <main className="mx-auto w-full max-w-7xl flex-1 px-4 py-8 sm:px-6"><Outlet /></main>
      </div>
    </div>
  );
}
