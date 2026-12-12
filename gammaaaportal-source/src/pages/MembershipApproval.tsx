import * as React from "react";
import { Search, Check, Award, X, AlertTriangle, SlidersHorizontal } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Textarea } from "@/components/ui/textarea";
import { PageHeader } from "@/components/shared";
import { MembersTable, ReviewSheet, useMemberActions } from "@/components/shared/admin-widgets";
import { usePortal } from "@/store/portal";
import { fullName, type Member, type MemberStatus } from "@/data/sample";

const DECADES = ["All batches", "2020s", "2010s", "2000s", "1990s"];

export default function MembershipApproval() {
  const { members, counts } = usePortal();
  const act = useMemberActions();
  const [tab, setTab] = React.useState<MemberStatus>("pending");
  const [q, setQ] = React.useState("");
  const [decade, setDecade] = React.useState("All batches");
  const [flagged, setFlagged] = React.useState(false);
  const [sel, setSel] = React.useState<Set<string>>(new Set());
  const [review, setReview] = React.useState<Member | null>(null);
  const [bulkReject, setBulkReject] = React.useState(false);
  const [reason, setReason] = React.useState("");

  const rows = members.filter((m) => {
    if (m.id === "m000" || m.status !== tab) return false;
    if (q && !`${fullName(m)} ${m.email} ${m.apoId} ${m.batchName}`.toLowerCase().includes(q.toLowerCase())) return false;
    if (decade !== "All batches" && String(m.batchYear).slice(0, 3) !== decade.slice(0, 3)) return false;
    if (flagged && !m.note) return false;
    return true;
  });
  const chosen = rows.filter((r) => sel.has(r.id));
  const tabCount = (s: MemberStatus) => members.filter((m) => m.status === s && m.id !== "m000").length;
  const flaggedCount = members.filter((m) => m.status === "pending" && m.note).length;

  React.useEffect(() => { setSel(new Set()); }, [tab]);

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader eyebrow="Membership" title="Membership Approval" description={`${counts.pending} applications waiting · ${flaggedCount} flagged for a closer look`} />

        <Card className="overflow-hidden">
          <div className="flex flex-col gap-3 border-b border-cream-200 p-4 sm:p-5">
            <div className="overflow-x-auto">
              <Tabs value={tab} onValueChange={(v) => setTab(v as MemberStatus)}>
                <TabsList>
                  <TabsTrigger value="pending">Pending ({tabCount("pending")})</TabsTrigger>
                  <TabsTrigger value="general">Approved · General ({tabCount("general")})</TabsTrigger>
                  <TabsTrigger value="migs">MIGS ({tabCount("migs")})</TabsTrigger>
                  <TabsTrigger value="rejected">Declined ({tabCount("rejected")})</TabsTrigger>
                </TabsList>
              </Tabs>
            </div>
            <div className="flex flex-col gap-2 sm:flex-row">
              <Input icon={<Search />} placeholder="Search name, email, APO ID, batch" value={q} onChange={(e) => setQ(e.target.value)} className="h-11 sm:max-w-sm" aria-label="Search applicants" />
              <Select value={decade} onValueChange={setDecade}>
                <SelectTrigger icon={<SlidersHorizontal />} className="h-11 sm:w-48" aria-label="Filter by batch decade"><SelectValue /></SelectTrigger>
                <SelectContent>{DECADES.map((d) => <SelectItem key={d} value={d}>{d}</SelectItem>)}</SelectContent>
              </Select>
              {tab === "pending" && (
                <Button variant={flagged ? "default" : "outline"} className="h-11" onClick={() => setFlagged((f) => !f)} aria-pressed={flagged}>
                  <AlertTriangle /> Flagged ({flaggedCount})
                </Button>
              )}
            </div>
          </div>

          {chosen.length > 0 && (
            <div className="flex animate-fade-in flex-wrap items-center gap-2 border-b border-brand-200 bg-brand-50 px-4 py-3 sm:px-5">
              <span className="mr-auto text-sm font-semibold text-brand-800">{chosen.length} selected</span>
              {tab === "pending" && <Button size="sm" variant="success" onClick={() => { act.approve(chosen); setSel(new Set()); }}><Check /> Approve</Button>}
              {(tab === "pending" || tab === "general") && <Button size="sm" variant="navy" onClick={() => { act.tagMigs(chosen); setSel(new Set()); }}><Award /> Tag as MIGS</Button>}
              {tab === "pending" && <Button size="sm" variant="destructive" onClick={() => setBulkReject(true)}><X /> Decline</Button>}
              <Button size="sm" variant="ghost" onClick={() => setSel(new Set())}>Clear</Button>
            </div>
          )}

          <MembersTable rows={rows} selectable={tab === "pending" || tab === "general"} selected={sel} onSelect={setSel} onReview={setReview} mode={tab} />
          <div className="flex items-center justify-between border-t border-cream-200 px-5 py-3 text-xs text-ink-faint">
            <span>Showing {rows.length} of {tabCount(tab)}</span>
            <span>Sample records · prototype data</span>
          </div>
        </Card>
      </div>

      <ReviewSheet member={review} onClose={() => setReview(null)} />

      <Dialog open={bulkReject} onOpenChange={setBulkReject}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Decline {chosen.length} application{chosen.length > 1 ? "s" : ""}?</DialogTitle>
            <DialogDescription>Applicants receive this reason by email and can re-apply.</DialogDescription>
          </DialogHeader>
          <div className="px-6 pb-6">
            <Textarea value={reason} onChange={(e) => setReason(e.target.value)} placeholder="Reason for declining" aria-label="Reason for declining" />
          </div>
          <DialogFooter>
            <Button variant="ghost" onClick={() => setBulkReject(false)}>Cancel</Button>
            <Button variant="destructive" disabled={reason.trim().length < 5} onClick={() => { act.reject(chosen, reason); setSel(new Set()); setBulkReject(false); setReason(""); }}>
              <X /> Decline
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </AdminLayout>
  );
}
