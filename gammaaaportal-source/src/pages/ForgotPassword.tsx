import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { Mail, KeyRound, MailCheck, ShieldCheck, ArrowRight, RotateCw } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Field, PasswordInput, Spinner, StrengthMeter, passwordStrength } from "@/components/shared";

type Stage = "request" | "sent" | "reset" | "done";

export default function ForgotPassword() {
  const [stage, setStage] = React.useState<Stage>("request");
  const [email, setEmail] = React.useState("");
  const [pw, setPw] = React.useState("");
  const [confirm, setConfirm] = React.useState("");
  const [err, setErr] = React.useState<string>();
  const [loading, setLoading] = React.useState(false);
  const [cooldown, setCooldown] = React.useState(0);
  const navigate = useNavigate();

  React.useEffect(() => {
    if (!cooldown) return;
    const t = setTimeout(() => setCooldown((c) => c - 1), 1000);
    return () => clearTimeout(t);
  }, [cooldown]);

  const wait = (fn: () => void) => { setLoading(true); setTimeout(() => { setLoading(false); fn(); }, 700); };

  const icon = { request: KeyRound, sent: MailCheck, reset: KeyRound, done: ShieldCheck }[stage];
  const Icon = icon;

  return (
    <AuthLayout mobileTitle="Reset Password" backTo="/login">
      <div key={stage} className="animate-fade-up">
        <span className="mx-auto grid size-16 place-items-center rounded-2xl bg-gradient-to-b from-brand-500 to-brand-700 text-white shadow-button lg:mx-0">
          <Icon className="size-8" />
        </span>

        {stage === "request" && (
          <>
            <h1 className="mt-5 text-center text-[26px] font-black text-navy-800 lg:text-left">Forgot your password?</h1>
            <p className="mt-1.5 text-center text-sm text-ink-soft lg:text-left">Enter the email you registered with and we'll send you a secure link to set a new one.</p>
            <form
              noValidate
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (!/^\S+@\S+\.\S+$/.test(email)) return setErr("Enter a valid email address.");
                setErr(undefined);
                wait(() => { setStage("sent"); setCooldown(30); });
              }}
            >
              <Field label="Email address" htmlFor="fp-email" error={err}>
                <Input id="fp-email" type="email" icon={<Mail />} placeholder="you@email.com" value={email} onChange={(e) => setEmail(e.target.value)} invalid={!!err} autoFocus />
              </Field>
              <Button size="lg" className="w-full" disabled={loading}>
                {loading ? <Spinner /> : <ArrowRight />} Send reset link
              </Button>
            </form>
          </>
        )}

        {stage === "sent" && (
          <>
            <h1 className="mt-5 text-center text-[26px] font-black text-navy-800 lg:text-left">Check your inbox</h1>
            <p className="mt-1.5 text-center text-sm text-ink-soft lg:text-left">
              If an account exists for <span className="font-semibold text-ink">{email}</span>, a reset link is on its way. It expires in 30 minutes.
            </p>
            <ul className="mt-6 space-y-2.5 rounded-2xl border border-cream-300 bg-white p-4 text-sm text-ink-soft">
              <li className="flex gap-2.5"><span className="font-bold text-brand-600">1.</span> Open the email from <span className="font-semibold text-ink">Gamma Alumni Portal</span>.</li>
              <li className="flex gap-2.5"><span className="font-bold text-brand-600">2.</span> Tap <span className="font-semibold text-ink">Reset password</span>.</li>
              <li className="flex gap-2.5"><span className="font-bold text-brand-600">3.</span> Can't find it? Check Spam or Promotions.</li>
            </ul>
            <Button size="lg" className="mt-6 w-full" onClick={() => setStage("reset")}>
              <MailCheck /> Simulate opening the email link
            </Button>
            <Button variant="ghost" className="mt-2 w-full" disabled={cooldown > 0} onClick={() => setCooldown(30)}>
              <RotateCw /> {cooldown > 0 ? `Resend in ${cooldown}s` : "Resend email"}
            </Button>
            <button onClick={() => setStage("request")} className="mx-auto mt-1 block text-sm font-semibold text-navy-600 hover:underline">Use a different email</button>
          </>
        )}

        {stage === "reset" && (
          <>
            <h1 className="mt-5 text-center text-[26px] font-black text-navy-800 lg:text-left">Set a new password</h1>
            <p className="mt-1.5 text-center text-sm text-ink-soft lg:text-left">Choose something you haven't used here before.</p>
            <form
              noValidate
              className="mt-6 space-y-4"
              onSubmit={(e) => {
                e.preventDefault();
                if (passwordStrength(pw) < 3) return setErr("Use 8+ characters with upper & lower case and a number.");
                if (pw !== confirm) return setErr("Passwords don't match.");
                setErr(undefined);
                wait(() => setStage("done"));
              }}
            >
              <Field label="New password" htmlFor="np">
                <PasswordInput id="np" value={pw} onChange={(e) => setPw(e.target.value)} placeholder="New password" autoComplete="new-password" />
              </Field>
              <StrengthMeter value={pw} />
              <Field label="Confirm new password" htmlFor="cp" error={err}>
                <PasswordInput id="cp" value={confirm} onChange={(e) => setConfirm(e.target.value)} placeholder="Re-enter new password" invalid={!!err} autoComplete="new-password" />
              </Field>
              <Button size="lg" className="w-full" disabled={loading}>{loading ? <Spinner /> : <KeyRound />} Update password</Button>
            </form>
          </>
        )}

        {stage === "done" && (
          <>
            <h1 className="mt-5 text-center text-[26px] font-black text-navy-800 lg:text-left">Password updated</h1>
            <p className="mt-1.5 text-center text-sm text-ink-soft lg:text-left">You can now log in with your new password. For your security, other devices were signed out.</p>
            <Button size="lg" className="mt-6 w-full" onClick={() => navigate("/login")}>Back to Log In</Button>
          </>
        )}

        {stage !== "done" && (
          <p className="mt-8 text-center text-sm text-ink-soft">
            Remembered it? <Link to="/login" className="font-semibold text-navy-600 hover:underline">Log in</Link>
          </p>
        )}
      </div>
    </AuthLayout>
  );
}
