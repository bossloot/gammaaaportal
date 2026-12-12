import * as React from "react";
import { Plus, Search, Wallet, Users, Hourglass, AlertCircle, CheckCircle2, FileDown, BellRing } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Field, MemberAvatar, PageHeader, StatCard, StatusBadge } from "@/components/shared";
import { CollectionsChart } from "@/components/shared/admin-widgets";
import { usePortal } from "@/store/portal";
import { CURRENT_MONTH, CURRENT_YEAR, MONTHLY_COLLECTIONS, PAYMENT_LABEL, amountOwed, fullName, isDuesCurrent, monthLabel, monthsBehind, type DuesRecord } from "@/data/sample";
import { FeeSchedule, PaymentPicker, type PaymentQuote } from "@/components/shared/fees";
import { fmtDate, peso } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

export default function DuesManagement() {
  const { members, dues, counts, dispatch, byId } = usePortal();
  const toast = useToast();
  const [q, setQ] = React.useState("");
  const [open, setOpen] = React.useState(false);
  const [form, setForm] = React.useState({ memberId: "", method: "GCash" as DuesRecord["method"], reference: "" });
  const [quote, setQuote] = React.useState<PaymentQuote>();
  const [err, setErr] = React.useState<string>();

  const active = members.filter((m) => m.status === "general" || m.status === "migs");
  const forVerification = dues.filter((d) => d.status === "for_verification");
  const ytd = MONTHLY_COLLECTIONS.reduce((a, d) => a + d.amount, 0);
  const ytdFees = MONTHLY_COLLECTIONS.reduce((a, d) => a + d.fees, 0);
  const paidCount = counts.migs;
  const pct = Math.round((paidCount / counts.total) * 100);
  // Average dues arrears (₱100 × months behind) in the sample, scaled to all members who are behind
  const behindSample = active.filter((m) => monthsBehind(m) > 0);
  const avgArrears = behindSample.length ? behindSample.reduce((a, m) => a + monthsBehind(m) * 100, 0) / behindSample.length : 0;
  const outstanding = Math.round(((counts.total - paidCount) * avgArrears) / 100) * 100;
  const feesUnpaid = active.filter((m) => !m.membershipFeePaid).length;

  const ledger = dues.filter((d) => {
    const m = byId(d.memberId);
    return !q || (m && `${fullName(m)} ${d.reference}`.toLowerCase().includes(q.toLowerCase()));
  });
  const unpaid = active.filter((m) => amountOwed(m) > 0).sort((a, b) => amountOwed(b) - amountOwed(a));

  const save = () => {
    if (!form.memberId) return setErr("Choose a member.");
    if (!form.reference.trim()) return setErr("Add the OR or transaction reference.");
    if (!quote) return;
    const m = byId(form.memberId)!;
    dispatch({ type: "recordDues", record: { id: "d" + Date.now(), memberId: form.memberId, ...quote, method: form.method, reference: form.reference, date: "2026-12-12", status: "verified", recordedBy: "Treasurer" } });
    const becomesMigs = m.status === "general" && (quote.type === "membership_fee" || m.membershipFeePaid) && (quote.type === "membership_fee" ? isDuesCurrent(m) : (quote.through ?? "") >= CURRENT_MONTH);
    toast({ title: "Payment recorded", description: `${fullName(m)} · ${PAYMENT_LABEL[quote.type]} (${quote.coverage}) · ${peso(quote.amount)}${becomesMigs ? " — now MIGS" : ""}` });
    setOpen(false);
    setErr(undefined);
    setForm({ ...form, memberId: "", reference: "" });
  };

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          eyebrow="Finance"
          title="Dues Management"
          description="Membership fees and dues · Manual recording only in this prototype"
          actions={
            <>
              <Button variant="outline" onClick={() => toast({ title: "Export is simulated", description: "CSV/Excel export comes with the backend.", tone: "info" })}><FileDown /> Export</Button>
              <Button onClick={() => setOpen(true)}><Plus /> Record payment</Button>
            </>
          }
        />

        <FeeSchedule compact />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<Wallet />} label={`Collected ${CURRENT_YEAR}`} value={peso(ytd)} sub={`Dues ${peso(ytd - ytdFees)} · Fees ${peso(ytdFees)}`} tone="emerald" />
          <StatCard icon={<Users />} label={`Current through ${monthLabel(CURRENT_MONTH).slice(0, 3)}`} value={`${pct}%`} sub={`${paidCount} of ${counts.total} members`} tone="gold" />
          <StatCard icon={<Hourglass />} label="For verification" value={forVerification.length} sub="Submitted by members" />
          <StatCard icon={<AlertCircle />} label="Dues arrears (est.)" value={peso(outstanding)} sub={`${counts.total - paidCount} behind · ${feesUnpaid} fees unpaid in sample`} tone="navy" />
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Card>
            <CardHeader>
              <CardTitle>Monthly collections</CardTitle>
              <CardDescription>Verified dues and membership fees by month, {CURRENT_YEAR}</CardDescription>
            </CardHeader>
            <CardContent><CollectionsChart data={MONTHLY_COLLECTIONS} /></CardContent>
          </Card>
          <Card>
            <CardHeader>
              <CardTitle>Members in good standing</CardTitle>
              <CardDescription>Fee paid and dues current through {monthLabel(CURRENT_MONTH)}</CardDescription>
            </CardHeader>
            <CardContent>
              <p className="font-display text-4xl font-black text-brand-700 tabular-nums">{pct}%</p>
              <Progress value={pct} className="mt-3 h-3" barClassName="from-gold-400 to-gold-500" label="Collection goal" />
              <p className="mt-2 text-sm text-ink-soft">{paidCount} paid · {counts.total - paidCount} remaining</p>
              <Button variant="secondary" className="mt-5 w-full" onClick={() => toast({ title: `Reminder queued for ${counts.total - paidCount} members`, description: "Email sending is simulated in the prototype.", tone: "info" })}>
                <BellRing /> Send dues reminder
              </Button>
            </CardContent>
          </Card>
        </div>

        <Card className="overflow-hidden">
          <Tabs defaultValue="verify">
            <div className="flex flex-col gap-3 border-b border-cream-200 p-4 sm:flex-row sm:items-center sm:justify-between sm:p-5">
              <div className="overflow-x-auto">
                <TabsList>
                  <TabsTrigger value="verify">For verification ({forVerification.length})</TabsTrigger>
                  <TabsTrigger value="ledger">Payment ledger</TabsTrigger>
                  <TabsTrigger value="unpaid">Unpaid ({unpaid.length})</TabsTrigger>
                </TabsList>
              </div>
              <Input icon={<Search />} placeholder="Search member or reference" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 sm:max-w-xs" aria-label="Search payments" />
            </div>

            <TabsContent value="verify" className="mt-0">
              {forVerification.length ? (
                <ul className="divide-y divide-cream-200">
                  {forVerification.map((d) => {
                    const m = byId(d.memberId)!;
                    return (
                      <li key={d.id} className="flex flex-col gap-3 p-4 sm:flex-row sm:items-center sm:px-5">
                        <div className="flex flex-1 items-center gap-3">
                          <MemberAvatar name={fullName(m)} className="size-9 text-xs" />
                          <div>
                            <p className="font-semibold text-ink">{fullName(m)}</p>
                            <p className="text-[13px] text-ink-soft">{PAYMENT_LABEL[d.type]} · {d.coverage} · {d.method} · <span className="font-mono text-xs">{d.reference}</span> · {fmtDate(d.date)}</p>
                          </div>
                        </div>
                        <span className="font-semibold tabular-nums text-ink">{peso(d.amount)}</span>
                        <div className="flex gap-2">
                          <Button size="sm" variant="secondary" onClick={() => toast({ title: "Receipt preview", description: "Uploaded images appear here once storage is connected.", tone: "info" })}>View receipt</Button>
                          <Button size="sm" variant="success" onClick={() => { dispatch({ type: "verifyDues", id: d.id }); toast({ title: "Payment verified", description: `${fullName(m)} · ${PAYMENT_LABEL[d.type]} · ${d.coverage}` }); }}><CheckCircle2 /> Verify</Button>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              ) : (
                <p className="p-10 text-center text-sm text-ink-soft">No payments waiting for verification.</p>
              )}
            </TabsContent>

            <TabsContent value="ledger" className="mt-0">
              <div className="overflow-x-auto">
                <table className="w-full min-w-[860px] text-left text-sm">
                  <thead>
                    <tr className="border-b border-cream-300 text-[12px] font-bold uppercase tracking-wider text-ink-faint">
                      <th className="py-3 pl-5">Member</th><th className="py-3">Payment</th><th className="py-3">Covers</th><th className="py-3">Method</th><th className="py-3">Reference</th><th className="py-3">Date</th><th className="py-3 text-right">Amount</th><th className="py-3 pr-5 text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-cream-200">
                    {ledger.slice(0, 14).map((d) => {
                      const m = byId(d.memberId)!;
                      return (
                        <tr key={d.id} className="hover:bg-cream-50">
                          <td className="py-3 pl-5"><div className="flex items-center gap-2.5"><MemberAvatar name={fullName(m)} className="size-8 text-[11px]" /><span className="font-semibold text-ink">{fullName(m)}</span></div></td>
                          <td className="py-3 text-ink-soft">{PAYMENT_LABEL[d.type]}</td>
                          <td className="py-3 text-ink-soft">{d.coverage}</td>
                          <td className="py-3 text-ink-soft">{d.method}</td>
                          <td className="py-3 font-mono text-xs text-ink-soft">{d.reference}</td>
                          <td className="py-3 text-ink-soft">{fmtDate(d.date)}</td>
                          <td className="py-3 text-right font-semibold tabular-nums">{peso(d.amount)}</td>
                          <td className="py-3 pr-5 text-right"><Badge variant={d.status === "verified" ? "success" : "warning"}>{d.status === "verified" ? "Verified" : "For verification"}</Badge></td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>
            </TabsContent>

            <TabsContent value="unpaid" className="mt-0">
              <ul className="divide-y divide-cream-200">
                {unpaid.filter((m) => !q || fullName(m).toLowerCase().includes(q.toLowerCase())).map((m) => (
                  <li key={m.id} className="flex items-center gap-3 p-4 sm:px-5">
                    <MemberAvatar name={fullName(m)} className="size-9 text-xs" />
                    <div className="flex-1">
                      <p className="font-semibold text-ink">{fullName(m)}</p>
                      <p className="text-[13px] text-ink-soft">
                        {!m.membershipFeePaid && <span className="font-semibold text-red-700">Fee unpaid · </span>}
                        {monthsBehind(m) ? `${monthsBehind(m)} mo behind` : "Dues current"} · paid thru {monthLabel(m.duesPaidThrough)}
                      </p>
                    </div>
                    <span className="font-semibold tabular-nums text-ink">{peso(amountOwed(m))}</span>
                    <StatusBadge status={m.status} className="hidden sm:inline-flex" />
                    <Button size="sm" variant="outline" onClick={() => { setForm({ ...form, memberId: m.id }); setOpen(true); }}>Record</Button>
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
        </Card>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Record a dues payment</DialogTitle>
            <DialogDescription>For payments received outside the portal (cash, transfer, e-wallet). No money is processed here.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 px-6 pb-6">
            <Field label="Member" htmlFor="rm" error={err && !form.memberId ? err : undefined}>
              <Select value={form.memberId} onValueChange={(v) => setForm({ ...form, memberId: v })}>
                <SelectTrigger id="rm" icon={<Users />}><SelectValue placeholder="Select member" /></SelectTrigger>
                <SelectContent>
                  {active.map((m) => <SelectItem key={m.id} value={m.id}>{fullName(m)} · {m.batchYear}</SelectItem>)}
                </SelectContent>
              </Select>
            </Field>
            {form.memberId && byId(form.memberId) && (
              <div className="animate-fade-in space-y-1.5">
                <p className="text-[13px] font-semibold text-ink-soft">Payment</p>
                <PaymentPicker member={byId(form.memberId)!} onChange={setQuote} />
              </div>
            )}
            <div className="grid grid-cols-2 gap-3">
              <Field label="Method" htmlFor="rmeth">
                <Select value={form.method} onValueChange={(v) => setForm({ ...form, method: v as DuesRecord["method"] })}>
                  <SelectTrigger id="rmeth"><SelectValue /></SelectTrigger>
                  <SelectContent>{["GCash", "Maya", "Bank Transfer", "Cash"].map((x) => <SelectItem key={x} value={x}>{x}</SelectItem>)}</SelectContent>
                </Select>
              </Field>
              <Field label="OR / reference no." htmlFor="rref" error={err && form.memberId ? err : undefined}>
                <Input id="rref" value={form.reference} onChange={(e) => setForm({ ...form, reference: e.target.value })} placeholder="OR-2026-0412" />
              </Field>
            </div>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={save} disabled={!form.memberId}><CheckCircle2 /> Save {form.memberId && quote ? peso(quote.amount) : "payment"}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
