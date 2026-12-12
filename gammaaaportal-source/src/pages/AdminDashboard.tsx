import * as React from "react";
import { Link, useNavigate } from "react-router-dom";
import { ClipboardList, Users, Award, Wallet, AlertCircle, ArrowRight, UserPlus, BadgeCheck, CreditCard, FileDown } from "lucide-react";
import { AdminLayout } from "@/components/layout/AdminLayout";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { PageHeader, StatCard } from "@/components/shared";
import { MembersTable, ReviewSheet, CollectionsChart } from "@/components/shared/admin-widgets";
import { usePortal } from "@/store/portal";
import { MONTHLY_COLLECTIONS, type Member } from "@/data/sample";
import { peso } from "@/lib/utils";
import { useToast } from "@/components/ui/toaster";

const ACTIVITY = [
  { icon: UserPlus, t: "Maria Santos submitted an application", when: "2 days ago", tone: "text-brand-600 bg-brand-50" },
  { icon: CreditCard, t: "Treasurer recorded 2026 dues for Liza Garcia", when: "2 days ago", tone: "text-emerald-700 bg-emerald-50" },
  { icon: BadgeCheck, t: "Noel Pascual was tagged as MIGS", when: "4 days ago", tone: "text-gold-600 bg-gold-100" },
  { icon: UserPlus, t: "Angela Lim submitted an application", when: "5 days ago", tone: "text-brand-600 bg-brand-50" },
];

export default function AdminDashboard() {
  const { members, counts } = usePortal();
  const navigate = useNavigate();
  const toast = useToast();
  const [review, setReview] = React.useState<Member | null>(null);
  const [tab, setTab] = React.useState("pending");
  const ytd = MONTHLY_COLLECTIONS.reduce((a, d) => a + d.amount, 0);
  const list = (s: Member["status"]) => members.filter((m) => m.status === s && m.id !== "m000");

  return (
    <AdminLayout>
      <div className="space-y-6">
        <PageHeader
          title="Admin Dashboard"
          description="Manage membership applications, approvals, and member status."
          actions={
            counts.pending > 0 ? (
              <Link to="/admin/approvals" className="inline-flex h-10 items-center gap-2 rounded-full border border-brand-200 bg-white px-4 text-sm font-bold text-brand-700 shadow-card transition hover:bg-brand-50">
                <AlertCircle className="size-[18px] fill-brand-600 text-white" /> {counts.pending} need admin approval
              </Link>
            ) : (
              <Button variant="outline" onClick={() => toast({ title: "Report export is simulated", tone: "info" })}><FileDown /> Export report</Button>
            )
          }
        />

        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard icon={<ClipboardList />} label="Pending Approvals" value={counts.pending} sub="Oldest: 11 days" onClick={() => navigate("/admin/approvals")} />
          <StatCard icon={<Users />} label="General Members" value={counts.general} sub="Approved, dues not current" tone="navy" onClick={() => setTab("general")} />
          <StatCard icon={<Award />} label="MIGS Members" value={counts.migs} sub="In good standing for 2026" tone="gold" onClick={() => setTab("migs")} />
          <StatCard icon={<Wallet />} label="Dues Collected 2026" value={peso(ytd)} sub="Dues + membership fees" tone="emerald" onClick={() => navigate("/admin/dues")} />
        </div>

        <Card className="overflow-hidden">
          <CardHeader className="flex-row flex-wrap items-center justify-between gap-3 space-y-0">
            <div>
              <CardTitle className="text-xl text-navy-800">Membership Management</CardTitle>
              <CardDescription>Review applicants and keep standing up to date.</CardDescription>
            </div>
            <Button variant="link" asChild><Link to="/admin/approvals">Open full view <ArrowRight className="size-4" /></Link></Button>
          </CardHeader>
          <Tabs value={tab} onValueChange={setTab}>
            <div className="overflow-x-auto px-5 sm:px-6">
              <TabsList>
                <TabsTrigger value="pending">Pending Approvals ({counts.pending})</TabsTrigger>
                <TabsTrigger value="general">General Members ({counts.general})</TabsTrigger>
                <TabsTrigger value="migs">MIGS Members ({counts.migs})</TabsTrigger>
              </TabsList>
            </div>
            <TabsContent value="pending"><MembersTable compact rows={list("pending").slice(0, 5)} onReview={setReview} mode="pending" /></TabsContent>
            <TabsContent value="general"><MembersTable compact rows={list("general").slice(0, 5)} onReview={setReview} mode="general" /></TabsContent>
            <TabsContent value="migs"><MembersTable compact rows={list("migs").slice(0, 5)} onReview={setReview} mode="migs" /></TabsContent>
          </Tabs>
        </Card>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[minmax(0,1fr)_360px]">
          <Card>
            <CardHeader className="flex-row items-start justify-between space-y-0">
              <div>
                <CardTitle>Collections, 2026</CardTitle>
                <CardDescription>Verified dues and membership fees · {peso(ytd)} year to date</CardDescription>
              </div>
              <Button variant="ghost" size="sm" asChild><Link to="/admin/dues">Details</Link></Button>
            </CardHeader>
            <CardContent><CollectionsChart data={MONTHLY_COLLECTIONS} /></CardContent>
          </Card>
          <Card>
            <CardHeader><CardTitle>Recent activity</CardTitle></CardHeader>
            <CardContent className="space-y-4">
              {ACTIVITY.map((a) => (
                <div key={a.t} className="flex gap-3">
                  <span className={`grid size-9 shrink-0 place-items-center rounded-full ${a.tone}`}><a.icon className="size-4" /></span>
                  <div>
                    <p className="text-sm leading-snug text-ink">{a.t}</p>
                    <p className="text-xs text-ink-faint">{a.when}</p>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
      <ReviewSheet member={review} onClose={() => setReview(null)} />
    </AdminLayout>
  );
}
