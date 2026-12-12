import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, UserPlus, LogIn, ShieldCheck, BadgeCheck, UserRound, Clock3 } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Field, PasswordInput, Spinner } from "@/components/shared";
import { usePortal } from "@/store/portal";

const DEMO = [
  { key: "migs", label: "MIGS", icon: BadgeCheck, email: "juan.delacruz@email.com" },
  { key: "general", label: "General", icon: UserRound, email: "juan.delacruz@email.com" },
  { key: "pending", label: "Applicant", icon: Clock3, email: "maria.santos@email.com" },
  { key: "admin", label: "Admin", icon: ShieldCheck, email: "admin@gammaalumni.org" },
] as const;

export default function Login() {
  const navigate = useNavigate();
  const { dispatch } = usePortal();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [role, setRole] = React.useState<(typeof DEMO)[number]["key"]>("migs");
  const [errors, setErrors] = React.useState<{ email?: string; password?: string }>({});
  const [loading, setLoading] = React.useState(false);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const errs: typeof errors = {};
    if (!/^\S+@\S+\.\S+$/.test(email)) errs.email = "Enter the email address you registered with.";
    if (password.length < 6) errs.password = "Enter your password (at least 6 characters).";
    setErrors(errs);
    if (Object.keys(errs).length) return;
    setLoading(true);
    setTimeout(() => {
      if (role === "admin") return navigate("/admin");
      if (role === "pending") return navigate("/pending");
      dispatch({ type: "setViewerStatus", status: role });
      navigate("/dashboard");
    }, 700);
  };

  const fillDemo = (d: (typeof DEMO)[number]) => {
    setRole(d.key);
    setEmail(d.email);
    setPassword("gamma-demo");
    setErrors({});
  };

  return (
    <AuthLayout hero>
      <div className="animate-fade-up">
        <div className="mb-7 hidden lg:block">
          <h1 className="text-[32px] font-black text-navy-800">Welcome back</h1>
          <p className="mt-1.5 text-ink-soft">Log in to your Gamma Alumni membership account.</p>
        </div>
        <h1 className="mb-5 text-center text-2xl font-black text-navy-800 lg:hidden">Welcome back</h1>

        <form onSubmit={submit} noValidate className="space-y-4">
          <Field label="Email address" htmlFor="email" error={errors.email}>
            <Input id="email" type="email" autoComplete="email" icon={<Mail />} placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} invalid={!!errors.email} />
          </Field>
          <Field label="Password" htmlFor="password" error={errors.password}>
            <PasswordInput id="password" autoComplete="current-password" placeholder="Enter your password" value={password} onChange={(e) => setPassword(e.target.value)} invalid={!!errors.password} />
          </Field>
          <div className="flex items-center justify-between pt-0.5">
            <label className="flex cursor-pointer items-center gap-2 text-sm text-ink-soft">
              <Checkbox defaultChecked /> Keep me logged in
            </label>
            <Link to="/forgot-password" className="text-sm font-semibold text-navy-600 underline-offset-4 hover:underline">
              Forgot password?
            </Link>
          </div>
          <Button type="submit" size="lg" className="w-full" disabled={loading}>
            {loading ? <Spinner /> : <LogIn />} {loading ? "Logging in…" : "Log In"}
          </Button>
        </form>

        <div className="my-6 flex items-center gap-3 text-xs font-semibold uppercase tracking-wider text-ink-faint">
          <span className="h-px flex-1 bg-cream-300" /> New to the portal? <span className="h-px flex-1 bg-cream-300" />
        </div>
        <Button variant="outline" size="lg" className="w-full" asChild>
          <Link to="/register">
            <UserPlus /> Create an Account
          </Link>
        </Button>

        <div className="mt-8 rounded-2xl border border-dashed border-gold-400/60 bg-gold-100/50 p-4">
          <p className="text-[12px] font-bold uppercase tracking-wider text-gold-700">Prototype · sign in as</p>
          <div className="mt-2.5 grid grid-cols-2 gap-2">
            {DEMO.map((d) => (
              <button
                key={d.key}
                type="button"
                onClick={() => fillDemo(d)}
                aria-pressed={role === d.key && !!email}
                className="flex h-10 items-center gap-2 rounded-lg border border-cream-300 bg-white px-3 text-[13px] font-semibold text-ink-soft transition hover:border-brand-300 hover:text-brand-700 aria-pressed:border-brand-500 aria-pressed:bg-brand-50 aria-pressed:text-brand-700"
              >
                <d.icon className="size-4" /> {d.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </AuthLayout>
  );
}
