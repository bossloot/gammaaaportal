import * as React from "react";
import { QRCodeSVG } from "qrcode.react";
import { RotateCw, Download, Wallet, Share2, ShieldCheck, Sun, Info } from "lucide-react";
import { MemberLayout } from "@/components/layout/MemberLayout";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Logo, MotifPillars } from "@/components/brand/brand";
import { MemberAvatar, Rosette } from "@/components/shared";
import { usePortal } from "@/store/portal";
import { fullName, monthLabel } from "@/data/sample";
import { cn, fmtDate } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

export default function DigitalId() {
  const { me } = usePortal();
  const toast = useToast();
  const [flipped, setFlipped] = React.useState(false);
  const migs = me.status === "migs";
  const name = fullName(me, true);
  const verifyUrl = `https://gammaalumni.org/verify/${me.memberNo}`;

  return (
    <MemberLayout title="Digital ID">
      <div className="grid grid-cols-1 items-start gap-8 pt-4 lg:pt-8 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="flex flex-col items-center">
          <p className="mb-4 text-center text-sm text-ink-soft lg:hidden">Tap the card to see the back.</p>
          <button
            onClick={() => setFlipped((f) => !f)}
            className="group w-full max-w-[500px] animate-fade-up [perspective:1600px] focus-visible:outline-none"
            aria-label={flipped ? "Show front of ID" : "Show back of ID"}
          >
            <div className={cn("relative aspect-[1.586/1] w-full transition-transform duration-700 [transform-style:preserve-3d]", flipped && "[transform:rotateY(180deg)]")}>
              {/* FRONT */}
              <div className="brand-gradient absolute inset-0 overflow-hidden rounded-[22px] text-left text-white shadow-[0_30px_60px_-24px_rgba(108,33,17,.65)] ring-1 ring-black/5 [backface-visibility:hidden]">
                <MotifPillars className="absolute -bottom-4 left-0 w-[120%] text-white/[.06]" />
                <div className="absolute inset-0 bg-[linear-gradient(115deg,transparent_30%,rgba(255,255,255,.14)_45%,transparent_60%)] bg-[length:250%_100%] animate-shimmer" />
                <div className="relative flex h-full flex-col p-[5%]">
                  <div className="flex items-center gap-2.5">
                    <Logo className="size-11 shrink-0 sm:size-14" />
                    <div className="leading-tight">
                      <p className="font-display text-[clamp(12px,3.6vw,16px)] font-black">Alpha Phi Omega</p>
                      <p className="text-[clamp(9px,2.6vw,11.5px)] font-semibold text-cream-100/85">Gamma Alumni Association</p>
                    </div>
                    <span className="ml-auto rounded-md border border-gold-300/50 bg-black/10 px-2 py-1 text-[clamp(8px,2.2vw,10px)] font-bold uppercase tracking-[0.18em] text-gold-200">Member ID</span>
                  </div>
                  <div className="mt-auto flex items-end gap-[4%]">
                    <MemberAvatar name={fullName(me)} className="aspect-[3/4] h-auto w-[24%] rounded-xl text-[clamp(18px,6vw,30px)] ring-2 ring-gold-300" />
                    <div className="min-w-0 flex-1 pb-0.5">
                      <p className="truncate font-display text-[clamp(15px,4.6vw,22px)] font-black leading-tight">{name}</p>
                      <p className="text-[clamp(10px,2.8vw,12.5px)] text-cream-100/85">{me.chapter} · {me.batchName} {me.batchYear}</p>
                      <div className="mt-[3%] grid grid-cols-2 gap-x-3 text-[clamp(8px,2.3vw,10.5px)]">
                        <span className="uppercase tracking-wider text-cream-100/70">Member No.</span>
                        <span className="uppercase tracking-wider text-cream-100/70">Valid thru</span>
                        <span className="font-mono text-[clamp(10px,2.8vw,13px)] font-semibold">{me.memberNo}</span>
                        <span className="font-mono text-[clamp(10px,2.8vw,13px)] font-semibold">{migs && me.duesPaidThrough ? `${me.duesPaidThrough.slice(5)}/${me.duesPaidThrough.slice(0, 4)}` : "—"}</span>
                      </div>
                    </div>
                    <div className="flex flex-col items-center gap-1">
                      {migs ? <Rosette className="size-[clamp(32px,10vw,48px)]" /> : null}
                      <span className={cn("rounded-full px-2 py-0.5 text-[clamp(8px,2.2vw,10px)] font-bold uppercase tracking-wider", migs ? "bg-gold-300 text-brand-950" : "bg-white/15 text-white")}>
                        {migs ? "MIGS" : "General"}
                      </span>
                    </div>
                  </div>
                </div>
                <div className="absolute inset-x-0 bottom-0 h-[3%] bg-gradient-to-r from-gold-300 via-gold-400 to-navy-600" />
              </div>
              {/* BACK */}
              <div className="absolute inset-0 overflow-hidden rounded-[22px] bg-cream-50 text-left text-ink shadow-[0_30px_60px_-24px_rgba(108,33,17,.45)] ring-1 ring-cream-300 [backface-visibility:hidden] [transform:rotateY(180deg)]">
                <div className="h-[9%] bg-navy-700" />
                <div className="flex h-[91%] gap-[5%] p-[5%]">
                  <div className="rounded-xl bg-white p-2 shadow-card">
                    <QRCodeSVG value={verifyUrl} size={512} fgColor="#152842" bgColor="#FFFFFF" level="M" className="h-full w-auto" />
                  </div>
                  <div className="flex min-w-0 flex-1 flex-col text-[clamp(9px,2.5vw,11.5px)] leading-snug text-ink-soft">
                    <p className="font-display text-[clamp(11px,3.2vw,14px)] font-bold text-navy-800">Scan to verify</p>
                    <p className="mt-1">This card is the property of the APO Gamma Alumni Association. Status is checked live when scanned.</p>
                    <p className="mt-auto truncate font-mono text-[clamp(8px,2.2vw,10px)] text-ink-faint">{me.apoId}</p>
                    <div className="mt-1 border-t border-cream-300 pt-1">
                      <p className="font-display text-[clamp(12px,3.4vw,16px)] italic text-navy-700">R. Tolentino</p>
                      <p className="text-[clamp(8px,2.2vw,10px)] uppercase tracking-wider text-ink-faint">Membership Chair</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </button>

          <div className="mt-6 flex flex-wrap justify-center gap-2">
            <Button variant="outline" onClick={() => setFlipped((f) => !f)}><RotateCw /> Flip card</Button>
            <Button onClick={() => toast({ title: "Download is simulated", description: "A print-ready PDF is generated once the backend is connected.", tone: "info" })}><Download /> Download</Button>
            <Button variant="navy" onClick={() => toast({ title: "Wallet pass is simulated", description: "Apple & Google Wallet passes come with the backend.", tone: "info" })}><Wallet /> Add to Wallet</Button>
          </div>
        </div>

        <aside className="space-y-4">
          <Card className={cn("p-5", migs ? "border-gold-300/70" : "")}>
            <div className="flex items-center gap-3">
              <span className={cn("grid size-11 place-items-center rounded-xl", migs ? "bg-gold-100 text-gold-600" : "bg-navy-50 text-navy-600")}>
                <ShieldCheck className="size-6" />
              </span>
              <div>
                <p className="font-display font-bold text-ink">{migs ? "Verified · Good Standing" : "Verified · General Member"}</p>
                <p className="text-xs text-ink-soft">Last checked {fmtDate("2026-12-12")}</p>
              </div>
            </div>
            <dl className="mt-4 grid grid-cols-2 gap-3 text-sm">
              <div className="rounded-xl bg-cream-100 p-3"><dt className="text-xs text-ink-faint">Status</dt><dd className="font-semibold text-ink">{migs ? "MIGS" : "General"}</dd></div>
              <div className="rounded-xl bg-cream-100 p-3"><dt className="text-xs text-ink-faint">Dues</dt><dd className="font-semibold text-ink">{migs ? `Thru ${monthLabel(me.duesPaidThrough)}` : "Behind"}</dd></div>
            </dl>
          </Card>
          <Card className="p-5 text-sm text-ink-soft">
            <p className="flex items-center gap-2 font-semibold text-ink"><Info className="size-4 text-brand-600" /> Using your ID</p>
            <ul className="mt-2 space-y-2">
              <li className="flex gap-2"><Sun className="mt-0.5 size-4 shrink-0 text-gold-500" /> Turn up screen brightness when presenting the QR at event check-in.</li>
              <li className="flex gap-2"><ShieldCheck className="mt-0.5 size-4 shrink-0 text-gold-500" /> The QR changes if your status changes — screenshots can't be reused.</li>
            </ul>
            <Button variant="ghost" size="sm" className="mt-3 -ml-2" onClick={() => toast({ title: "Verification link copied", description: verifyUrl })}><Share2 /> Copy verification link</Button>
          </Card>
        </aside>
      </div>
    </MemberLayout>
  );
}
