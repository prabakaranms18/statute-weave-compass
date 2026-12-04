import { createFileRoute, Link, useNavigate } from "@tanstack/react-router";
import { useState } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell, Field, emailOk } from "@/components/lex/auth-shell";
import { actions } from "@/lib/store";

export const Route = createFileRoute("/login")({
  head: () => ({ meta: [{ title: "Sign in — LexForge" }, { name: "description", content: "Sign in to LexForge." }, { property: "og:title", content: "Sign in — LexForge" }, { property: "og:description", content: "Sign in to LexForge." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Login,
});

function Login() {
  const nav = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [err, setErr] = useState<{ email?: string; pw?: string }>({});
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const n: { email?: string; pw?: string } = {};
    if (!emailOk(email)) n.email = "Enter a valid work email.";
    if (pw.length < 8) n.pw = "Password must be at least 8 characters.";
    setErr(n);
    if (Object.keys(n).length) return;
    actions.signIn(email.split("@")[0] ?? "User", email);
    toast.success("Signed in to demo workspace");
    void nav({ to: "/app" });
  };
  return (
    <AuthShell title="Sign in" desc="Access your compliance workspace.">
      <form onSubmit={submit} className="space-y-4" noValidate>
        <Field id="email" label="Work email" error={err.email}><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@company.com" /></Field>
        <Field id="pw" label="Password" error={err.pw}><Input id="pw" type="password" value={pw} onChange={(e) => setPw(e.target.value)} /></Field>
        <div className="text-right text-xs"><Link to="/forgot-password" className="text-primary hover:underline">Forgot password?</Link></div>
        <Button type="submit" className="w-full">Sign in</Button>
        <p className="text-center text-sm text-muted-foreground">No account? <Link to="/signup" className="text-primary hover:underline">Create one</Link></p>
      </form>
    </AuthShell>
  );
}
