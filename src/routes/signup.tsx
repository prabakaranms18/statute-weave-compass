import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell, Field, emailOk } from "@/components/lex/auth-shell";
import { actions } from "@/lib/store";

export const Route = createFileRoute("/signup")({
  head: () => ({ meta: [{ title: "Create account — LexForge" }, { name: "description", content: "Create a LexForge workspace." }, { property: "og:title", content: "Create account — LexForge" }, { property: "og:description", content: "Create a LexForge workspace." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Signup,
});

type E = Partial<Record<"name" | "email" | "pw" | "pw2", string>>;
function Signup() {
  const nav = useNavigate();
  const [f, setF] = useState({ name: "", email: "", pw: "", pw2: "" });
  const [err, setErr] = useState<E>({});
  const set = (k: keyof typeof f) => (e: React.ChangeEvent<HTMLInputElement>) => setF({ ...f, [k]: e.target.value });
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n: E = {};
    if (f.name.trim().length < 2) n.name = "Enter your full name.";
    if (!emailOk(f.email)) n.email = "Enter a valid work email.";
    if (f.pw.length < 8 || !/\d/.test(f.pw)) n.pw = "At least 8 characters including a number.";
    if (f.pw2 !== f.pw) n.pw2 = "Passwords do not match.";
    setErr(n);
    if (Object.keys(n).length) return;
    actions.signIn(f.name, f.email);
    toast.success("Workspace created");
    void nav({ to: "/app" });
  };
  return (
    <AuthShell title="Create your workspace" desc="Start resolving regulatory conflicts.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field id="name" label="Full name" error={err.name}><Input id="name" value={f.name} onChange={set("name")} /></Field>
        <Field id="email" label="Work email" error={err.email}><Input id="email" type="email" value={f.email} onChange={set("email")} /></Field>
        <Field id="pw" label="Password" error={err.pw}><Input id="pw" type="password" value={f.pw} onChange={set("pw")} /></Field>
        <Field id="pw2" label="Confirm password" error={err.pw2}><Input id="pw2" type="password" value={f.pw2} onChange={set("pw2")} /></Field>
        <Button type="submit" className="w-full">Create account</Button>
        <p className="text-center text-sm text-muted-foreground">Have an account? <Link to="/login" className="text-primary hover:underline">Sign in</Link></p>
      </form>
    </AuthShell>
  );
}
