import { useEffect, useMemo, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Section } from "@/components/Section";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import {
  Select, SelectContent, SelectItem, SelectTrigger, SelectValue,
} from "@/components/ui/select";
import {
  Dialog, DialogContent, DialogHeader, DialogTitle, DialogFooter, DialogDescription,
} from "@/components/ui/dialog";
import {
  AlertDialog, AlertDialogAction, AlertDialogCancel, AlertDialogContent,
  AlertDialogDescription, AlertDialogFooter, AlertDialogHeader, AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import {
  Table, TableBody, TableCell, TableHead, TableHeader, TableRow,
} from "@/components/ui/table";
import { toast } from "sonner";
import {
  ArrowLeft, LogOut, Mail, Phone, RefreshCw, ShieldAlert, Trash2, Search,
} from "lucide-react";

type Status = "new" | "in_progress" | "resolved" | "archived";
type Contact = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  inquiry_type: string;
  message: string;
  status: Status;
  admin_notes: string | null;
  created_at: string;
  updated_at: string;
};

const STATUS_META: Record<Status, { label: string; className: string }> = {
  new:         { label: "New",         className: "bg-primary/15 text-primary border-primary/30" },
  in_progress: { label: "In progress", className: "bg-amber-500/15 text-amber-400 border-amber-500/30" },
  resolved:    { label: "Resolved",    className: "bg-emerald-500/15 text-emerald-400 border-emerald-500/30" },
  archived:    { label: "Archived",    className: "bg-muted text-muted-foreground border-border" },
};

const AdminContacts = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<"loading" | "noauth" | "noadmin" | "ok">("loading");
  const [rows, setRows] = useState<Contact[]>([]);
  const [q, setQ] = useState("");
  const [filter, setFilter] = useState<"all" | Status>("all");
  const [selected, setSelected] = useState<Contact | null>(null);
  const [deleteId, setDeleteId] = useState<string | null>(null);
  const [refreshing, setRefreshing] = useState(false);
  const [notesDraft, setNotesDraft] = useState("");
  const [saving, setSaving] = useState(false);

  const load = async () => {
    setRefreshing(true);
    const { data, error } = await supabase
      .from("contact_submissions")
      .select("*")
      .order("created_at", { ascending: false })
      .limit(500);
    setRefreshing(false);
    if (error) { toast.error(error.message); return; }
    setRows((data ?? []) as Contact[]);
  };

  useEffect(() => {
    (async () => {
      const { data: userRes } = await supabase.auth.getUser();
      if (!userRes.user) { setState("noauth"); return; }
      const { data: roles } = await supabase
        .from("user_roles").select("role").eq("user_id", userRes.user.id);
      const isAdmin = (roles ?? []).some((r: any) => r.role === "admin");
      if (!isAdmin) { setState("noadmin"); return; }
      await load();
      setState("ok");
    })();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate("/auth");
  };

  const counts = useMemo(() => {
    const c: Record<string, number> = { all: rows.length, new: 0, in_progress: 0, resolved: 0, archived: 0 };
    rows.forEach((r) => { c[r.status] = (c[r.status] ?? 0) + 1; });
    return c;
  }, [rows]);

  const filtered = useMemo(() => {
    const needle = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (filter !== "all" && r.status !== filter) return false;
      if (!needle) return true;
      return (
        r.name.toLowerCase().includes(needle) ||
        r.email.toLowerCase().includes(needle) ||
        (r.phone ?? "").toLowerCase().includes(needle) ||
        r.message.toLowerCase().includes(needle) ||
        (r.admin_notes ?? "").toLowerCase().includes(needle)
      );
    });
  }, [rows, q, filter]);

  const updateStatus = async (id: string, status: Status) => {
    const prev = rows;
    setRows((rs) => rs.map((r) => (r.id === id ? { ...r, status } : r)));
    const { error } = await supabase.from("contact_submissions").update({ status }).eq("id", id);
    if (error) { setRows(prev); toast.error(error.message); return; }
    toast.success(`Marked ${STATUS_META[status].label.toLowerCase()}`);
    if (selected?.id === id) setSelected({ ...selected, status });
  };

  const openDetail = (c: Contact) => {
    setSelected(c);
    setNotesDraft(c.admin_notes ?? "");
  };

  const saveNotes = async () => {
    if (!selected) return;
    setSaving(true);
    const { error } = await supabase
      .from("contact_submissions")
      .update({ admin_notes: notesDraft })
      .eq("id", selected.id);
    setSaving(false);
    if (error) { toast.error(error.message); return; }
    setRows((rs) => rs.map((r) => (r.id === selected.id ? { ...r, admin_notes: notesDraft } : r)));
    setSelected({ ...selected, admin_notes: notesDraft });
    toast.success("Notes saved");
  };

  const deleteRow = async () => {
    if (!deleteId) return;
    const id = deleteId;
    setDeleteId(null);
    const prev = rows;
    setRows((rs) => rs.filter((r) => r.id !== id));
    if (selected?.id === id) setSelected(null);
    const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
    if (error) { setRows(prev); toast.error(error.message); return; }
    toast.success("Submission deleted");
  };

  if (state === "loading") {
    return <Section><p className="text-center text-muted-foreground">Loading…</p></Section>;
  }
  if (state === "noauth") {
    return (
      <Section eyebrow="Admin" title="Sign in required">
        <div className="mx-auto max-w-md text-center">
          <Button onClick={() => navigate("/auth")} className="cta-glow bg-primary text-primary-foreground hover:bg-primary/90">
            Go to sign in
          </Button>
        </div>
      </Section>
    );
  }
  if (state === "noadmin") {
    return (
      <Section eyebrow="Admin" title="Access denied">
        <div className="mx-auto max-w-md rounded-xl border border-destructive/40 bg-destructive/5 p-6 text-center">
          <ShieldAlert className="mx-auto h-8 w-8 text-destructive" />
          <p className="mt-3 text-sm text-foreground">
            Your account does not have admin privileges.
          </p>
          <Button onClick={signOut} variant="outline" className="mt-5">Sign out</Button>
        </div>
      </Section>
    );
  }

  const FILTERS: Array<{ key: "all" | Status; label: string }> = [
    { key: "all", label: "All" },
    { key: "new", label: "New" },
    { key: "in_progress", label: "In progress" },
    { key: "resolved", label: "Resolved" },
    { key: "archived", label: "Archived" },
  ];

  return (
    <Section eyebrow="Admin" title="Contact submissions">
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" asChild>
          <Link to="/admin"><ArrowLeft className="mr-1 h-4 w-4" /> Back to admin</Link>
        </Button>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={load} disabled={refreshing}>
            <RefreshCw className={`mr-1 h-4 w-4 ${refreshing ? "animate-spin" : ""}`} /> Refresh
          </Button>
          <Button variant="outline" size="sm" onClick={signOut}>
            <LogOut className="mr-1 h-4 w-4" /> Sign out
          </Button>
        </div>
      </div>

      <div className="mb-4 flex flex-wrap items-center gap-2">
        {FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setFilter(f.key)}
            className={`chip transition ${filter === f.key ? "bg-primary/15 text-primary border-primary/40" : "hover:border-primary/30"}`}
          >
            {f.label} <span className="ml-1 opacity-70">({counts[f.key] ?? 0})</span>
          </button>
        ))}
        <div className="ml-auto relative w-full max-w-xs">
          <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <Input
            value={q}
            onChange={(e) => setQ(e.target.value)}
            placeholder="Search name, email, message…"
            className="pl-9"
          />
        </div>
      </div>

      <div className="overflow-x-auto rounded-xl border border-border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead className="w-[140px]">When</TableHead>
              <TableHead>Contact</TableHead>
              <TableHead>Type</TableHead>
              <TableHead>Message</TableHead>
              <TableHead className="w-[170px]">Status</TableHead>
              <TableHead className="w-[80px] text-right">Actions</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((c) => (
              <TableRow
                key={c.id}
                className="cursor-pointer"
                onClick={() => openDetail(c)}
              >
                <TableCell className="whitespace-nowrap text-xs text-muted-foreground">
                  {new Date(c.created_at).toLocaleString()}
                </TableCell>
                <TableCell>
                  <div className="font-medium">{c.name}</div>
                  <div className="text-xs text-muted-foreground">{c.email}</div>
                  {c.phone && <div className="text-xs text-muted-foreground">{c.phone}</div>}
                </TableCell>
                <TableCell><span className="chip">{c.inquiry_type}</span></TableCell>
                <TableCell className="max-w-md">
                  <p className="line-clamp-2 text-sm text-muted-foreground">{c.message}</p>
                </TableCell>
                <TableCell onClick={(e) => e.stopPropagation()}>
                  <Select value={c.status} onValueChange={(v) => updateStatus(c.id, v as Status)}>
                    <SelectTrigger className="h-8">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {(Object.keys(STATUS_META) as Status[]).map((s) => (
                        <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </TableCell>
                <TableCell className="text-right" onClick={(e) => e.stopPropagation()}>
                  <Button
                    variant="ghost"
                    size="icon"
                    onClick={() => setDeleteId(c.id)}
                    aria-label="Delete submission"
                  >
                    <Trash2 className="h-4 w-4 text-destructive" />
                  </Button>
                </TableCell>
              </TableRow>
            ))}
            {filtered.length === 0 && (
              <TableRow>
                <TableCell colSpan={6} className="py-10 text-center text-muted-foreground">
                  {rows.length === 0 ? "No submissions yet." : "No submissions match your filters."}
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>

      <Dialog open={!!selected} onOpenChange={(o) => !o && setSelected(null)}>
        <DialogContent className="max-w-2xl">
          {selected && (
            <>
              <DialogHeader>
                <DialogTitle className="flex items-center gap-3">
                  {selected.name}
                  <Badge variant="outline" className={STATUS_META[selected.status].className}>
                    {STATUS_META[selected.status].label}
                  </Badge>
                </DialogTitle>
                <DialogDescription>
                  Received {new Date(selected.created_at).toLocaleString()}
                  {" · "}Type: <span className="text-foreground">{selected.inquiry_type}</span>
                </DialogDescription>
              </DialogHeader>

              <div className="grid gap-4">
                <div className="flex flex-wrap gap-2">
                  <Button variant="outline" size="sm" asChild>
                    <a href={`mailto:${selected.email}`}>
                      <Mail className="mr-1 h-4 w-4" /> {selected.email}
                    </a>
                  </Button>
                  {selected.phone && (
                    <Button variant="outline" size="sm" asChild>
                      <a href={`tel:${selected.phone}`}>
                        <Phone className="mr-1 h-4 w-4" /> {selected.phone}
                      </a>
                    </Button>
                  )}
                  <div className="ml-auto flex items-center gap-2">
                    <span className="text-xs text-muted-foreground">Status</span>
                    <Select
                      value={selected.status}
                      onValueChange={(v) => updateStatus(selected.id, v as Status)}
                    >
                      <SelectTrigger className="h-8 w-[150px]"><SelectValue /></SelectTrigger>
                      <SelectContent>
                        {(Object.keys(STATUS_META) as Status[]).map((s) => (
                          <SelectItem key={s} value={s}>{STATUS_META[s].label}</SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                </div>

                <div>
                  <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Message</div>
                  <div className="whitespace-pre-line rounded-lg border border-border bg-muted/30 p-4 text-sm">
                    {selected.message}
                  </div>
                </div>

                <div>
                  <div className="mb-1 text-xs uppercase tracking-wide text-muted-foreground">Internal notes</div>
                  <Textarea
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    rows={4}
                    placeholder="Add follow-up notes visible only to admins…"
                  />
                </div>
              </div>

              <DialogFooter className="gap-2 sm:justify-between">
                <Button
                  variant="ghost"
                  className="text-destructive hover:text-destructive"
                  onClick={() => setDeleteId(selected.id)}
                >
                  <Trash2 className="mr-1 h-4 w-4" /> Delete
                </Button>
                <div className="flex gap-2">
                  <Button variant="outline" onClick={() => setSelected(null)}>Close</Button>
                  <Button
                    onClick={saveNotes}
                    disabled={saving || notesDraft === (selected.admin_notes ?? "")}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    {saving ? "Saving…" : "Save notes"}
                  </Button>
                </div>
              </DialogFooter>
            </>
          )}
        </DialogContent>
      </Dialog>

      <AlertDialog open={!!deleteId} onOpenChange={(o) => !o && setDeleteId(null)}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Delete this submission?</AlertDialogTitle>
            <AlertDialogDescription>
              This permanently removes the contact submission and its notes. This cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction
              onClick={deleteRow}
              className="bg-destructive text-destructive-foreground hover:bg-destructive/90"
            >
              Delete
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Section>
  );
};

export default AdminContacts;
