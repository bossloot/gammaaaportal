import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { UserRound, IdCard, Users, CalendarDays, Mail, Phone, MapPin, Cake, Landmark, ChevronLeft, ChevronRight, Info, CheckCircle2 } from "lucide-react";
import { AuthLayout } from "@/components/layout/AuthLayout";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Field, PasswordInput, Spinner, Stepper, StrengthMeter, passwordStrength } from "@/components/shared";
import { BATCH_YEARS, CHAPTERS, SUFFIXES, type Member } from "@/data/sample";
import { usePortal } from "@/store/portal";

type Form = {
  lastName: string; firstName: string; middleName: string; suffix: string;
  chapter: string; apoId: string; batchName: string; batchYear: string;
  birthdate: string; address: string; email: string; phone: string; password: string; confirm: string; agree: boolean;
};
const EMPTY: Form = { lastName: "", firstName: "", middleName: "", suffix: "", chapter: "Gamma Chapter", apoId: "", batchName: "", batchYear: "", birthdate: "", address: "", email: "", phone: "", password: "", confirm: "", agree: false };

const STEPS = [
  { short: "Personal", title: "Personal Information", desc: "Let's get to know you. Enter your details exactly as they appear on your valid ID." },
  { short: "Fraternal", title: "Fraternal Information", desc: "Tell us about your Alpha Phi Omega membership so the committee can verify you." },
  { short: "Contact & Account", title: "Contact & Account", desc: "How we can reach you, and the password you'll use to log in." },
];

const ageFrom = (d: string) => {
  if (!d) return null;
  const b = new Date(d), n = new Date("2026-12-12");
  let a = n.getFullYear() - b.getFullYear();
  if (n < new Date(n.getFullYear(), b.getMonth(), b.getDate())) a--;
  return a;
};

export default function Register() {
  const [step, setStep] = React.useState(0);
  const [f, setF] = React.useState<Form>(EMPTY);
  const [errors, setErrors] = React.useState<Partial<Record<keyof Form, string>>>({});
  const [submitting, setSubmitting] = React.useState(false);
  const navigate = useNavigate();
  const { dispatch } = usePortal();
  const topRef = React.useRef<HTMLDivElement>(null);

  const set = <K extends keyof Form>(k: K) => (v: Form[K]) => {
    setF((s) => ({ ...s, [k]: v }));
    if (errors[k]) setErrors((e) => ({ ...e, [k]: undefined }));
  };
  const bind = (k: keyof Form) => ({ id: k, value: f[k] as string, onChange: (e: React.ChangeEvent<HTMLInputElement>) => set(k)(e.target.value as never), invalid: !!errors[k] });

  const validate = (s: number) => {
    const e: typeof errors = {};
    if (s === 0) {
      if (!f.lastName.trim()) e.lastName = "Last name is required.";
      if (!f.firstName.trim()) e.firstName = "First name is required.";
    }
    if (s === 1) {
      if (!f.chapter) e.chapter = "Select your chapter.";
      if (!/^[A-Za-z0-9-]{4,}$/.test(f.apoId.trim())) e.apoId = "Enter your APO ID number (e.g. APO-G-2008-117).";
      if (!f.batchName.trim()) e.batchName = "Enter your batch name.";
      if (!f.batchYear) e.batchYear = "Select your batch year.";
    }
    if (s === 2) {
      const age = ageFrom(f.birthdate);
      if (!f.birthdate || age === null || age < 18) e.birthdate = "Enter a valid date of birth (18 or older).";
      if (f.address.trim().length < 8) e.address = "Enter your complete address.";
      if (!/^\S+@\S+\.\S+$/.test(f.email)) e.email = "Enter a valid email address.";
      if (f.phone.replace(/\D/g, "").length < 10) e.phone = "Enter a mobile number, e.g. 0917 555 0142.";
      if (passwordStrength(f.password) < 3) e.password = "Use 8+ characters with upper & lower case and a number.";
      if (f.confirm !== f.password || !f.confirm) e.confirm = "Passwords don't match.";
      if (!f.agree) e.agree = "Please confirm before submitting.";
    }
    setErrors(e);
    return Object.keys(e).length === 0;
  };

  const go = (n: number) => {
    setStep(n);
    topRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  const next = () => validate(step) && go(step + 1);
  const submit = (ev: React.FormEvent) => {
    ev.preventDefault();
    if (step < 2) return next();
    if (!validate(2)) return;
    setSubmitting(true);
    setTimeout(() => {
      const m: Member = {
        id: "new-" + Date.now(), firstName: f.firstName, middleName: f.middleName, lastName: f.lastName, suffix: f.suffix,
        email: f.email, phone: f.phone, address: f.address, city: f.address.split(",").pop()?.trim() || "", age: ageFrom(f.birthdate) ?? 0,
        chapter: f.chapter, apoId: f.apoId.toUpperCase(), batchName: f.batchName, batchYear: Number(f.batchYear), status: "pending", appliedOn: "2026-12-12",
      };
      dispatch({ type: "addMember", member: m });
      navigate("/pending", { state: { name: f.firstName, email: f.email } });
    }, 900);
  };

  const s = STEPS[step];

  return (
    <AuthLayout mobileTitle="Create Account" backTo={step === 0 ? "/login" : undefined} className="lg:max-w-[520px]">
      <div ref={topRef} className="scroll-mt-6" />
      <Stepper steps={STEPS.map((x) => x.short)} current={step} />
      <div key={step} className="mt-6 animate-fade-up">
        <p className="text-center text-xs font-bold uppercase tracking-[0.16em] text-brand-600 lg:text-left">Step {step + 1} of 3</p>
        <h1 className="mt-1 text-center text-[24px] font-black text-navy-800 lg:text-left lg:text-[28px]">{s.title}</h1>
        <p className="mx-auto mt-1.5 max-w-sm text-center text-sm text-ink-soft lg:mx-0 lg:max-w-none lg:text-left">{s.desc}</p>

        <form onSubmit={submit} noValidate className="mt-6 space-y-4">
          {step === 0 && (
            <>
              <Field label="Last name" htmlFor="lastName" error={errors.lastName}>
                <Input {...bind("lastName")} icon={<UserRound />} placeholder="Dela Cruz" autoComplete="family-name" />
              </Field>
              <Field label="First name" htmlFor="firstName" error={errors.firstName}>
                <Input {...bind("firstName")} icon={<UserRound />} placeholder="Juan" autoComplete="given-name" />
              </Field>
              <div className="grid grid-cols-[1fr_140px] gap-3">
                <Field label="Middle name" htmlFor="middleName" optional>
                  <Input {...bind("middleName")} icon={<UserRound />} placeholder="Santiago" autoComplete="additional-name" />
                </Field>
                <Field label="Suffix" htmlFor="suffix" optional>
                  <Select value={f.suffix} onValueChange={set("suffix")}>
                    <SelectTrigger id="suffix"><SelectValue placeholder="None" /></SelectTrigger>
                    <SelectContent>{SUFFIXES.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
              </div>
            </>
          )}

          {step === 1 && (
            <>
              <Field label="Chapter" htmlFor="chapter" error={errors.chapter}>
                <Select value={f.chapter} onValueChange={set("chapter")}>
                  <SelectTrigger id="chapter" icon={<Landmark />} invalid={!!errors.chapter}><SelectValue placeholder="Select chapter" /></SelectTrigger>
                  <SelectContent>{CHAPTERS.map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="APO ID number" htmlFor="apoId" error={errors.apoId} hint="Found on your chapter membership certificate.">
                <Input {...bind("apoId")} icon={<IdCard />} placeholder="APO-G-2008-117" className="uppercase" />
              </Field>
              <div className="grid gap-4 sm:grid-cols-[1fr_160px] sm:gap-3">
                <Field label="Batch name" htmlFor="batchName" error={errors.batchName}>
                  <Input {...bind("batchName")} icon={<Users />} placeholder="Batch Tanglaw" />
                </Field>
                <Field label="Batch year" htmlFor="batchYear" error={errors.batchYear}>
                  <Select value={f.batchYear} onValueChange={set("batchYear")}>
                    <SelectTrigger id="batchYear" icon={<CalendarDays />} invalid={!!errors.batchYear}><SelectValue placeholder="Year" /></SelectTrigger>
                    <SelectContent>{BATCH_YEARS.map((y) => <SelectItem key={y} value={String(y)}>{y}</SelectItem>)}</SelectContent>
                  </Select>
                </Field>
              </div>
            </>
          )}

          {step === 2 && (
            <>
              <div className="grid gap-4 sm:grid-cols-2 sm:gap-3">
                <Field label="Date of birth" htmlFor="birthdate" error={errors.birthdate} hint={ageFrom(f.birthdate) ? `Age ${ageFrom(f.birthdate)}` : undefined}>
                  <Input {...bind("birthdate")} type="date" icon={<Cake />} max="2008-12-12" />
                </Field>
                <Field label="Mobile number" htmlFor="phone" error={errors.phone}>
                  <Input {...bind("phone")} type="tel" icon={<Phone />} placeholder="0917 555 0142" autoComplete="tel" />
                </Field>
              </div>
              <Field label="Address" htmlFor="address" error={errors.address}>
                <Input {...bind("address")} icon={<MapPin />} placeholder="House no., street, city" autoComplete="street-address" />
              </Field>
              <Field label="Email address" htmlFor="email" error={errors.email} hint="This will be your login.">
                <Input {...bind("email")} type="email" icon={<Mail />} placeholder="you@email.com" autoComplete="email" />
              </Field>
              <Field label="Password" htmlFor="password" error={errors.password}>
                <PasswordInput {...bind("password")} placeholder="Create a password" autoComplete="new-password" />
              </Field>
              <StrengthMeter value={f.password} />
              <Field label="Confirm password" htmlFor="confirm" error={errors.confirm}>
                <PasswordInput
                  {...bind("confirm")}
                  placeholder="Re-enter password"
                  autoComplete="new-password"
                />
              </Field>
              <label className="flex cursor-pointer items-start gap-3 rounded-xl border border-cream-300 bg-white p-3.5 text-[13.5px] leading-snug text-ink-soft">
                <Checkbox checked={f.agree} onCheckedChange={(v) => set("agree")(v === true)} className="mt-0.5" aria-invalid={!!errors.agree} />
                <span>
                  I confirm the information above is accurate and agree to the association's{" "}
                  <a className="font-semibold text-navy-600 underline-offset-2 hover:underline" href="#/register">data privacy notice</a>.
                  {errors.agree && <span className="mt-1 block font-medium text-red-700">{errors.agree}</span>}
                </span>
              </label>
              <div className="flex gap-3 rounded-xl border border-gold-300 bg-gold-100/70 p-3.5 text-[13.5px] text-gold-700">
                <Info className="mt-0.5 size-[18px] shrink-0" />
                <p><span className="font-bold">All registrations are subject to admin approval.</span> The Membership Committee usually reviews applications within 3–5 business days. Once approved, a one-time membership fee of ₱2,000 applies; dues are ₱100 a month or ₱1,000 for a full year paid at once.</p>
              </div>
            </>
          )}

          <div className="flex gap-3 pt-3">
            {step > 0 && (
              <Button type="button" variant="outline" size="lg" className="w-32" onClick={() => go(step - 1)}>
                <ChevronLeft /> Back
              </Button>
            )}
            <Button type="submit" size="lg" className="flex-1" disabled={submitting}>
              {step < 2 ? (<>Next <ChevronRight /></>) : submitting ? (<><Spinner /> Submitting…</>) : (<><CheckCircle2 /> Create Account</>)}
            </Button>
          </div>
        </form>
        <p className="mt-6 text-center text-sm text-ink-soft">
          Already a member? <Link to="/login" className="font-semibold text-navy-600 hover:underline">Log in</Link>
        </p>
      </div>
    </AuthLayout>
  );
}
