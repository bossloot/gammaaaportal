import * as React from "react";
import { CheckCircle2, Smartphone, Landmark, Upload, Receipt, Info, AlertCircle, Wallet } from "lucide-react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Card, CardHeader, CardTitle, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Field, PageHeader, SectionTitle } from "@/components/shared";
import { FeeSchedule, PaymentPicker, type PaymentQuote } from "@/components/shared/fees";
import { usePortal } from "@/store/portal";
import { CURRENT_MONTH, MEMBERSHIP_FEE, MONTHLY_DUES, PAYMENT_LABEL, amountOwed, isDuesCurrent, monthLabel, monthsBehind } from "@/data/sample";
import { fmtDate, peso } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

export default function MemberDues() {
  const { me, dues, dispatch } = usePortal();
  const toast = useToast();
  const [open, setOpen] = React.useState(false);
  const [quote, setQuote] = React.useState<PaymentQuote>();
  const [ref, setRef] = React.useState("");
  const mine = dues.filter((d) => d.memberId === me.id);
  const current = isDuesCurrent(me);
  const behind = monthsBehind(me);
  const owed = amountOwed(me);

  const submit = () => {
    if (!quote) return;
    dispatch({
      type: "recordDues",
      record: { id: "d" + Date.now(), memberId: me.id, ...quote, method: "GCash", reference: ref || "GC-PENDING", date: "2026-12-12", status: "for_verification", recordedBy: "Online submission" },
    });
    setOpen(false);
    setRef("");
    toast({ title: "Submitted for verification", description: `${PAYMENT_LABEL[quote.type]} · ${peso(quote.amount)}. The Treasurer will confirm within 2 business days.` });
  };

  return (
    <MemberLayout title="Dues & Payments">
      <div className="space-y-6">
        <Card className="animate-fade-up p-5 sm:p-6">
          <PageHeader
            eyebrow="Dues & Payments"
            title={owed === 0 ? `You're paid through ${monthLabel(me.duesPaidThrough)}` : `${peso(owed)} due now`}
            description={
              owed === 0
                ? "Your dues are current. Pay 2027 in one payment of ₱1,000 before Jan 31 and save ₱200."
                : "Settle your balance to become a Member in Good Standing (MIGS)."
            }
          />
          <div className="mt-5 grid gap-3 sm:grid-cols-3">
            <div className="rounded-2xl bg-cream-100 p-4">
              <p className="text-xs font-semibold text-ink-faint">Membership fee</p>
              <p className="mt-1 flex items-center gap-1.5 font-semibold text-ink">
                {me.membershipFeePaid ? <><CheckCircle2 className="size-4 text-emerald-600" /> Paid</> : <><AlertCircle className="size-4 text-red-600" /> {peso(MEMBERSHIP_FEE)} unpaid</>}
              </p>
            </div>
            <div className="rounded-2xl bg-cream-100 p-4">
              <p className="text-xs font-semibold text-ink-faint">Dues paid through</p>
              <p className="mt-1 flex items-center gap-1.5 font-semibold text-ink">
                {current ? <CheckCircle2 className="size-4 text-emerald-600" /> : <AlertCircle className="size-4 text-red-600" />} {monthLabel(me.duesPaidThrough)}
              </p>
            </div>
            <div className="rounded-2xl bg-cream-100 p-4">
              <p className="text-xs font-semibold text-ink-faint">Unpaid months (to {monthLabel(CURRENT_MONTH)})</p>
              <p className="mt-1 font-semibold text-ink">{behind ? `${behind} × ${peso(MONTHLY_DUES)} = ${peso(behind * MONTHLY_DUES)}` : "None"}</p>
            </div>
          </div>
          <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-ink-soft">Paid already? Upload your receipt so the Treasurer can verify it.</p>
            <Button onClick={() => setOpen(true)}><Upload /> {owed ? "Pay & submit proof" : "Pay ahead & submit proof"}</Button>
          </div>
        </Card>

        <section>
          <SectionTitle>Fee schedule</SectionTitle>
          <FeeSchedule />
        </section>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <Card>
            <CardHeader><CardTitle>How to pay</CardTitle></CardHeader>
            <CardContent className="space-y-3">
              {[
                { icon: Smartphone, t: "GCash / Maya", d: "Send to 0917 000 0000 · APO Gamma Alumni Assn." },
                { icon: Landmark, t: "Bank transfer", d: "BPI · Acct. 0000-0000-00 · APO Gamma Alumni Assn." },
                { icon: Receipt, t: "Cash", d: "Pay the Treasurer at any general assembly or event." },
              ].map((m) => (
                <div key={m.t} className="flex gap-3 rounded-xl border border-cream-300 p-3.5">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl bg-brand-50 text-brand-600"><m.icon className="size-5" /></span>
                  <div><p className="font-semibold text-ink">{m.t}</p><p className="text-[13px] text-ink-soft">{m.d}</p></div>
                </div>
              ))}
              <p className="flex gap-2 text-xs text-ink-faint"><Info className="size-4 shrink-0" /> Account details are placeholders. Online card payments are not part of this prototype.</p>
            </CardContent>
          </Card>
          <div>
            <SectionTitle>Payment history</SectionTitle>
            <Card className="divide-y divide-cream-200">
              {mine.length ? mine.map((d) => (
                <div key={d.id} className="flex items-center gap-3 p-4">
                  <span className={d.type === "membership_fee" ? "grid size-10 shrink-0 place-items-center rounded-full bg-gold-100 text-gold-600" : "grid size-10 shrink-0 place-items-center rounded-full bg-emerald-50 text-emerald-700"}>
                    {d.type === "membership_fee" ? <Wallet className="size-5" /> : <CheckCircle2 className="size-5" />}
                  </span>
                  <div className="min-w-0 flex-1">
                    <p className="font-semibold text-ink">{PAYMENT_LABEL[d.type]}</p>
                    <p className="text-[13px] text-ink-soft">{d.coverage}{d.type === "monthly" ? ` (${d.months} mo)` : ""} · {fmtDate(d.date)} · {d.method}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold tabular-nums text-ink">{peso(d.amount)}</p>
                    <Badge variant={d.status === "verified" ? "success" : "warning"} className="mt-0.5">{d.status === "verified" ? "Verified" : "For verification"}</Badge>
                  </div>
                </div>
              )) : <p className="p-6 text-center text-sm text-ink-soft">No payments yet.</p>}
            </Card>
          </div>
        </div>
      </div>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>What are you paying for?</DialogTitle>
            <DialogDescription>Choose a payment, pay through any channel, then send us the reference number.</DialogDescription>
          </DialogHeader>
          <div className="space-y-4 px-6 pb-6">
            <PaymentPicker member={me} onChange={setQuote} />
            <Field label="Reference number" htmlFor="ref"><Input id="ref" value={ref} onChange={(e) => setRef(e.target.value)} placeholder="e.g. GC-8814 2210 5531" /></Field>
            <Field label="Receipt screenshot" htmlFor="rcpt">
              <label htmlFor="rcpt" className="flex h-24 cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-cream-400 bg-white text-sm text-ink-soft hover:border-brand-400 hover:bg-brand-50/40">
                <Upload className="size-5 text-brand-600" /> Tap to upload an image
                <input id="rcpt" type="file" accept="image/*" className="sr-only" />
              </label>
            </Field>
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setOpen(false)}>Cancel</Button>
            <Button onClick={submit}>Submit {quote ? peso(quote.amount) : ""}</Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </MemberLayout>
  );
}
