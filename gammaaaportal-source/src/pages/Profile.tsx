import * as React from "react";
import { Link } from "react-router-dom";
import { PencilLine, Save, X, Camera, UserRound, Landmark, Phone, ShieldCheck, Mail, MapPin, Briefcase, IdCard, Users, CalendarDays, KeyRound } from "lucide-react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Switch } from "@/components/ui/switch";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Field, MemberAvatar, StatusBadge } from "@/components/shared";
import { usePortal } from "@/store/portal";
import { fullName } from "@/data/sample";
import { fmtDate } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

function Row({ icon, label, value }: { icon: React.ReactNode; label: string; value?: React.ReactNode }) {
  return (
    <div className="flex items-start gap-3 py-3.5">
      <span className="mt-0.5 text-ink-faint [&_svg]:size-[18px]">{icon}</span>
      <div className="min-w-0 flex-1 sm:flex sm:items-center sm:justify-between sm:gap-6">
        <p className="text-[13px] font-semibold text-ink-soft">{label}</p>
        <p className="truncate text-[15px] text-ink sm:text-right">{value || <span className="text-ink-faint">—</span>}</p>
      </div>
    </div>
  );
}

export default function Profile() {
  const { me } = usePortal();
  const toast = useToast();
  const [edit, setEdit] = React.useState(false);
  const [draft, setDraft] = React.useState({ phone: me.phone, email: me.email, address: me.address, profession: me.profession ?? "", company: me.company ?? "" });
  const name = fullName(me, true);

  return (
    <MemberLayout title="My Profile">
      <Card className="relative animate-fade-up overflow-hidden p-0">
        <div className="brand-gradient relative h-24 sm:h-28">
          <div className="absolute inset-x-0 bottom-0 h-1 bg-gradient-to-r from-gold-300 via-gold-400 to-navy-600" />
        </div>
        <div className="flex flex-col gap-4 px-5 pb-5 sm:flex-row sm:items-end sm:px-6 sm:pb-6">
          <div className="relative -mt-12 w-fit">
            <MemberAvatar name={fullName(me)} ring="white" className="size-24 text-3xl shadow-lift" />
            <button onClick={() => toast({ title: "Photo upload connects to storage later", tone: "info" })} className="absolute bottom-0 right-0 grid size-9 place-items-center rounded-full border-2 border-white bg-brand-600 text-white shadow hover:bg-brand-700" aria-label="Change photo">
              <Camera className="size-4" />
            </button>
          </div>
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h1 className="text-2xl font-black text-navy-800">{name}</h1>
              <StatusBadge status={me.status} />
            </div>
            <p className="mt-0.5 text-sm text-ink-soft">
              Member No. <span className="font-semibold text-ink">{me.memberNo}</span> · {me.chapter} · {me.batchName} {me.batchYear}
            </p>
          </div>
          {!edit ? (
            <Button variant="outline" onClick={() => setEdit(true)}><PencilLine /> Edit profile</Button>
          ) : (
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => setEdit(false)}><X /> Cancel</Button>
              <Button onClick={() => { setEdit(false); toast({ title: "Profile updated", description: "Your changes are saved." }); }}><Save /> Save</Button>
            </div>
          )}
        </div>
      </Card>

      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_340px]">
        <Tabs defaultValue="personal">
          <TabsList className="w-full justify-start overflow-x-auto sm:w-auto">
            <TabsTrigger value="personal"><UserRound className="size-4" /> Personal</TabsTrigger>
            <TabsTrigger value="fraternal"><Landmark className="size-4" /> Fraternal</TabsTrigger>
            <TabsTrigger value="contact"><Phone className="size-4" /> Contact</TabsTrigger>
          </TabsList>
          <TabsContent value="personal">
            <Card className="px-5 sm:px-6">
              <div className="divide-y divide-cream-200">
                <Row icon={<UserRound />} label="Full name" value={fullName(me, true)} />
                <Row icon={<CalendarDays />} label="Age" value={me.age} />
                {edit ? (
                  <div className="grid gap-4 py-4 sm:grid-cols-2">
                    <Field label="Profession" htmlFor="profession"><Input id="profession" icon={<Briefcase />} value={draft.profession} onChange={(e) => setDraft({ ...draft, profession: e.target.value })} /></Field>
                    <Field label="Company / Organization" htmlFor="company"><Input id="company" icon={<Briefcase />} value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} /></Field>
                  </div>
                ) : (
                  <Row icon={<Briefcase />} label="Profession" value={`${draft.profession} · ${draft.company}`} />
                )}
              </div>
              <p className="pb-4 text-xs text-ink-faint">Name changes need committee approval — contact the secretariat.</p>
            </Card>
          </TabsContent>
          <TabsContent value="fraternal">
            <Card className="px-5 sm:px-6">
              <div className="divide-y divide-cream-200">
                <Row icon={<Landmark />} label="Chapter" value={me.chapter} />
                <Row icon={<IdCard />} label="APO ID number" value={<span className="font-mono text-sm">{me.apoId}</span>} />
                <Row icon={<Users />} label="Batch name" value={me.batchName} />
                <Row icon={<CalendarDays />} label="Batch year" value={me.batchYear} />
                <Row icon={<ShieldCheck />} label="Member since" value={me.approvedOn ? fmtDate(me.approvedOn) : "—"} />
              </div>
              <p className="pb-4 text-xs text-ink-faint">Fraternal details are verified by the Membership Committee and can't be edited here.</p>
            </Card>
          </TabsContent>
          <TabsContent value="contact">
            <Card className="px-5 sm:px-6">
              {edit ? (
                <div className="grid gap-4 py-5">
                  <Field label="Email address" htmlFor="pe"><Input id="pe" icon={<Mail />} value={draft.email} onChange={(e) => setDraft({ ...draft, email: e.target.value })} /></Field>
                  <Field label="Mobile number" htmlFor="pp"><Input id="pp" icon={<Phone />} value={draft.phone} onChange={(e) => setDraft({ ...draft, phone: e.target.value })} /></Field>
                  <Field label="Address" htmlFor="pa"><Input id="pa" icon={<MapPin />} value={draft.address} onChange={(e) => setDraft({ ...draft, address: e.target.value })} /></Field>
                </div>
              ) : (
                <div className="divide-y divide-cream-200">
                  <Row icon={<Mail />} label="Email" value={draft.email} />
                  <Row icon={<Phone />} label="Mobile" value={draft.phone} />
                  <Row icon={<MapPin />} label="Address" value={draft.address} />
                </div>
              )}
            </Card>
          </TabsContent>
        </Tabs>

        <aside id="settings" className="space-y-4 lg:pt-[52px]">
          <Card>
            <CardHeader>
              <CardTitle>Directory privacy</CardTitle>
              <CardDescription>Choose what fellow members see.</CardDescription>
            </CardHeader>
            <CardContent className="space-y-4">
              {[
                ["Show me in the Member Directory", true],
                ["Show my mobile number", false],
                ["Show my profession & company", true],
                ["Email me event announcements", true],
              ].map(([l, d]) => (
                <label key={l as string} className="flex cursor-pointer items-center justify-between gap-4 text-sm text-ink">
                  {l}
                  <Switch defaultChecked={d as boolean} />
                </label>
              ))}
            </CardContent>
          </Card>
          <Card className="p-5">
            <p className="font-display font-bold text-ink">Security</p>
            <p className="mt-1 text-sm text-ink-soft">Password last changed 4 months ago.</p>
            <Button variant="secondary" size="sm" className="mt-3" asChild>
              <Link to="/forgot-password"><KeyRound /> Change password</Link>
            </Button>
          </Card>
        </aside>
      </div>
    </MemberLayout>
  );
}
