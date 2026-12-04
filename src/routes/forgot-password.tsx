import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { MailCheck } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { AuthShell, Field, emailOk } from "@/components/lex/auth-shell";

export const Route = createFileRoute("/forgot-password")({
  head: () => ({ meta: [{ title: "Reset password — LexForge" }, { name: "description", content: "Reset your LexForge password." }, { property: "og:title", content: "Reset password — LexForge" }, { property: "og:description", content: "Reset your LexForge password." }, { property: "og:type", content: "website" }, { name: "twitter:card", content: "summary" }] }),
  component: Forgot,
});

function Forgot() {
  const [email, setEmail] = useState("");
  const [err, setErr] = useState<string>();
  const [sent, setSent] = useState(false);
  return (
    <AuthShell title="Reset password" desc="We'll send a reset link to your email.">
      {sent ? (
        <div className="space-y-4 text-center"><MailCheck className="mx-auto size-10 text-success" /><p className="text-sm text-muted-foreground">In demo mode no email is sent. Once real accounts are connected, a reset link will be delivered to <span className="text-foreground">{email}</span>.</p><Button asChild variant="outline" className="w-full"><Link to="/login">Back to sign in</Link></Button></div>
      ) : (
        <form noValidate className="space-y-4" onSubmit={(e) => { e.preventDefault(); if (!emailOk(email)) { setErr("Enter a valid email."); return; } setErr(undefined); setSent(true); }}>
          <Field id="email" label="Email" error={err}><Input id="email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} /></Field>
          <Button type="submit" className="w-full">Send reset link</Button>
          <p className="text-center text-sm"><Link to="/login" className="text-primary hover:underline">Back to sign in</Link></p>
        </form>
      )}
    </AuthShell>
  );
}
