import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { BriefcaseBusiness, Check, ChevronRight, ClipboardList, Mail, Plus, RefreshCw, Save, Shield, Trash2, UserMinus, UserPlus, X } from "lucide-react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/AuthProvider";
import { supabase } from "@/integrations/supabase/client";
import { site } from "@/lib/site";

type Tab = "openings" | "leads" | "roles";
type ContactStatus = "new" | "in_progress" | "resolved" | "archived";

type Opening = {
  id: string;
  title: string;
  department: string | null;
  location: string | null;
  employment_type: string | null;
  description: string;
  apply_email: string | null;
  active: boolean;
};

type Lead = {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  inquiry_type: string;
  message: string;
  status: ContactStatus;
  admin_notes: string | null;
  created_at: string;
};

type Role = { id: string; user_id: string; role: "admin" | "user"; created_at: string };

const emptyOpening = (): Omit<Opening, "id" | "active"> & { active: boolean } => ({
  title: "", department: "", location: "", employment_type: "Full-time", description: "", apply_email: site.contact.email.split(",")[0] ?? "", active: true,
});

const tabItems = [
  { id: "openings" as const, label: "Openings", icon: BriefcaseBusiness },
  { id: "leads" as const, label: "Leads", icon: ClipboardList },
  { id: "roles" as const, label: "Roles", icon: Shield },
];

const formatDate = (value: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

const AdminDashboard = () => {
  const { user, signOut, refreshRole } = useAuth();
  const [tab, setTab] = useState<Tab>("openings");
  const [openings, setOpenings] = useState<Opening[]>([]);
  const [leads, setLeads] = useState<Lead[]>([]);
  const [roles, setRoles] = useState<Role[]>([]);
  const [opening, setOpening] = useState(emptyOpening());
  const [editingId, setEditingId] = useState<string | null>(null);
  const [newUserId, setNewUserId] = useState("");
  const [newRole, setNewRole] = useState<"admin" | "user">("admin");
  const [leadFilter, setLeadFilter] = useState<"all" | ContactStatus>("all");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const loadData = async () => {
    setLoading(true);
    const [openingResult, leadResult, roleResult] = await Promise.all([
      supabase.from("careers_open_roles").select("*").order("created_at", { ascending: false }),
      supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }),
      supabase.from("user_roles").select("*").order("created_at", { ascending: false }),
    ]);

    if (openingResult.error || leadResult.error || roleResult.error) {
      toast.error("Some control-room data could not be loaded.");
    }
    setOpenings((openingResult.data as Opening[]) ?? []);
    setLeads((leadResult.data as Lead[]) ?? []);
    setRoles((roleResult.data as Role[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { void loadData(); }, []);

  const filteredLeads = useMemo(() => leadFilter === "all" ? leads : leads.filter((lead) => lead.status === leadFilter), [leadFilter, leads]);

  const saveOpening = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!opening.title.trim() || !opening.description.trim()) {
      toast.error("Title and job description are required.");
      return;
    }
    setSaving(true);
    const payload = { ...opening, title: opening.title.trim(), description: opening.description.trim(), department: opening.department?.trim() || null, location: opening.location?.trim() || null, employment_type: opening.employment_type?.trim() || null, apply_email: opening.apply_email?.trim() || null };
    const result = editingId
      ? await supabase.from("careers_open_roles").update(payload).eq("id", editingId)
      : await supabase.from("careers_open_roles").insert(payload);
    setSaving(false);
    if (result.error) { toast.error(result.error.message); return; }
    toast.success(editingId ? "Opening updated." : "Opening published.");
    setOpening(emptyOpening());
    setEditingId(null);
    await loadData();
  };

  const editOpening = (item: Opening) => {
    setEditingId(item.id);
    setOpening({ title: item.title, department: item.department ?? "", location: item.location ?? "", employment_type: item.employment_type ?? "", description: item.description, apply_email: item.apply_email ?? "", active: item.active });
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteOpening = async (id: string) => {
    if (!window.confirm("Remove this opening from the careers pipeline?")) return;
    const { error } = await supabase.from("careers_open_roles").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Opening removed.");
    await loadData();
  };

  const toggleOpening = async (item: Opening) => {
    const { error } = await supabase.from("careers_open_roles").update({ active: !item.active }).eq("id", item.id);
    if (error) { toast.error(error.message); return; }
    setOpenings((items) => items.map((current) => current.id === item.id ? { ...current, active: !item.active } : current));
  };

  const updateLead = async (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => {
    const { error } = await supabase.from("contact_submissions").update(patch).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setLeads((items) => items.map((lead) => lead.id === id ? { ...lead, ...patch } : lead));
    toast.success("Lead updated.");
  };

  const deleteLead = async (id: string) => {
    if (!window.confirm("Delete this lead permanently?")) return;
    const { error } = await supabase.from("contact_submissions").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setLeads((items) => items.filter((lead) => lead.id !== id));
    toast.success("Lead deleted.");
  };

  const addRole = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const userId = newUserId.trim();
    if (!userId) { toast.error("Enter a user ID."); return; }
    const { error } = await supabase.from("user_roles").insert({ user_id: userId, role: newRole });
    if (error) { toast.error(error.message); return; }
    setNewUserId("");
    toast.success("Role assigned.");
    await loadData();
  };

  const removeRole = async (role: Role) => {
    if (!window.confirm(`Remove ${role.role} access for this user?`)) return;
    const { error } = await supabase.from("user_roles").delete().eq("id", role.id);
    if (error) { toast.error(error.message); return; }
    setRoles((items) => items.filter((item) => item.id !== role.id));
    await refreshRole();
    toast.success("Role removed.");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-6 sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <header className="flex flex-col gap-5 border-b border-border pb-6 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <Link to="/" className="text-[10px] uppercase tracking-[0.3em] text-primary hover:text-foreground">A Square Innovations</Link>
            <h1 className="mt-3 text-4xl text-foreground sm:text-5xl">Control room</h1>
            <p className="mt-2 text-sm text-muted-foreground">Hiring, inquiries and access management.</p>
          </div>
          <div className="flex items-center gap-3">
            <span className="hidden text-right sm:block"><span className="block text-xs text-foreground">{user?.email}</span><span className="text-[10px] uppercase tracking-[0.2em] text-primary">Administrator</span></span>
            <Button variant="outline" size="sm" onClick={() => void loadData()} aria-label="Refresh dashboard"><RefreshCw className="h-4 w-4" /> Refresh</Button>
            <Button variant="ghost" size="sm" onClick={() => void signOut()}><X className="h-4 w-4" /> Sign out</Button>
          </div>
        </header>

        <div className="mt-8 grid gap-8 lg:grid-cols-[220px_1fr]">
          <aside className="h-fit border-y border-border py-3 lg:border-y-0 lg:border-r lg:py-0 lg:pr-6">
            <nav className="grid grid-cols-3 gap-2 lg:grid-cols-1" aria-label="Admin sections">
              {tabItems.map(({ id, label, icon: Icon }) => (
                <Button key={id} variant={tab === id ? "secondary" : "ghost"} className="justify-start uppercase tracking-[0.15em]" onClick={() => setTab(id)}>
                  <Icon className="h-4 w-4" /> <span className="hidden sm:inline">{label}</span><span className="sm:hidden">{label.slice(0, 4)}</span><ChevronRight className="ml-auto hidden h-4 w-4 lg:block" />
                </Button>
              ))}
            </nav>
            <div className="mt-8 hidden border-t border-border pt-6 text-xs text-muted-foreground lg:block">
              <p className="uppercase tracking-[0.2em] text-primary">Live inventory</p>
              <div className="mt-4 space-y-2"><p className="flex justify-between"><span>Openings</span><strong className="text-foreground">{openings.filter((item) => item.active).length}</strong></p><p className="flex justify-between"><span>New leads</span><strong className="text-foreground">{leads.filter((item) => item.status === "new").length}</strong></p><p className="flex justify-between"><span>Operators</span><strong className="text-foreground">{roles.filter((item) => item.role === "admin").length}</strong></p></div>
            </div>
          </aside>

          <section aria-live="polite">
            {loading ? <div className="glass p-10 text-center text-sm text-muted-foreground">Loading control-room data…</div> : (
              <>
                {tab === "openings" && <OpeningsPanel openings={openings} opening={opening} editingId={editingId} saving={saving} onChange={setOpening} onSubmit={saveOpening} onCancel={() => { setOpening(emptyOpening()); setEditingId(null); }} onEdit={editOpening} onDelete={deleteOpening} onToggle={toggleOpening} />}
                {tab === "leads" && <LeadsPanel leads={filteredLeads} filter={leadFilter} onFilterChange={setLeadFilter} onUpdate={updateLead} onDelete={deleteLead} />}
                {tab === "roles" && <RolesPanel roles={roles} newUserId={newUserId} newRole={newRole} onUserIdChange={setNewUserId} onRoleChange={setNewRole} onSubmit={addRole} onRemove={removeRole} />}
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

const OpeningsPanel = ({ openings, opening, editingId, saving, onChange, onSubmit, onCancel, onEdit, onDelete, onToggle }: { openings: Opening[]; opening: ReturnType<typeof emptyOpening>; editingId: string | null; saving: boolean; onChange: (value: ReturnType<typeof emptyOpening>) => void; onSubmit: (event: React.FormEvent<HTMLFormElement>) => void; onCancel: () => void; onEdit: (opening: Opening) => void; onDelete: (id: string) => void; onToggle: (opening: Opening) => void }) => (
  <div className="space-y-8">
    <div className="flex items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Careers pipeline</p><h2 className="mt-2 text-3xl">Manage openings</h2></div><span className="text-xs text-muted-foreground">{openings.length} total records</span></div>
    <form onSubmit={onSubmit} className="glass grid gap-5 p-5 sm:p-7">
      <div className="flex items-center justify-between border-b border-border pb-4"><h3 className="text-lg">{editingId ? "Edit opening" : "Publish an opening"}</h3>{editingId && <Button type="button" variant="ghost" size="sm" onClick={onCancel}><X className="h-4 w-4" /> Cancel</Button>}</div>
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Title *" value={opening.title} onChange={(value) => onChange({ ...opening, title: value })} />
        <Field label="Department" value={opening.department ?? ""} onChange={(value) => onChange({ ...opening, department: value })} />
        <Field label="Location" value={opening.location ?? ""} onChange={(value) => onChange({ ...opening, location: value })} />
        <Field label="Employment type" value={opening.employment_type ?? ""} onChange={(value) => onChange({ ...opening, employment_type: value })} />
        <Field label="Apply email" type="email" value={opening.apply_email ?? ""} onChange={(value) => onChange({ ...opening, apply_email: value })} />
        <label className="flex items-center gap-3 self-end pb-3 text-sm text-foreground"><input type="checkbox" checked={opening.active} onChange={(event) => onChange({ ...opening, active: event.target.checked })} /> Visible on careers page</label>
      </div>
      <label className="grid gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Job description<textarea className="lux-field min-h-40 resize-y text-sm normal-case tracking-normal" value={opening.description} onChange={(event) => onChange({ ...opening, description: event.target.value })} required /></label>
      <Button type="submit" className="w-fit uppercase tracking-[0.18em]" disabled={saving}><Save className="h-4 w-4" /> {saving ? "Saving" : editingId ? "Save changes" : "Publish opening"}</Button>
    </form>
    <div className="space-y-3">{openings.map((item) => <article key={item.id} className="glass flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-3"><h3 className="text-lg">{item.title}</h3><span className={`chip ${item.active ? "border-primary/50 text-primary" : "border-border text-muted-foreground"}`}>{item.active ? "Live" : "Hidden"}</span></div><p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{[item.department, item.location, item.employment_type].filter(Boolean).join(" · ") || "No metadata"}</p><p className="mt-3 line-clamp-2 whitespace-pre-line text-sm text-muted-foreground">{item.description}</p></div><div className="flex shrink-0 flex-wrap gap-2"><Button variant="outline" size="sm" onClick={() => onToggle(item)}>{item.active ? "Hide" : "Publish"}</Button><Button variant="outline" size="sm" onClick={() => onEdit(item)}><Save className="h-4 w-4" /> Edit</Button><Button variant="ghost" size="sm" onClick={() => onDelete(item.id)} aria-label={`Delete ${item.title}`}><Trash2 className="h-4 w-4 text-destructive" /></Button></div></article>)}</div>
  </div>
);

const LeadsPanel = ({ leads, filter, onFilterChange, onUpdate, onDelete }: { leads: Lead[]; filter: "all" | ContactStatus; onFilterChange: (value: "all" | ContactStatus) => void; onUpdate: (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => void; onDelete: (id: string) => void }) => (
  <div className="space-y-8">
    <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Contact pipeline</p><h2 className="mt-2 text-3xl">Review leads</h2></div><select className="lux-field max-w-[180px]" value={filter} onChange={(event) => onFilterChange(event.target.value as "all" | ContactStatus)}><option value="all">All statuses</option><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option><option value="archived">Archived</option></select></div>
    {leads.length === 0 ? <div className="glass p-10 text-center text-sm text-muted-foreground">No leads match this filter.</div> : <div className="space-y-4">{leads.map((lead) => <LeadCard key={lead.id} lead={lead} onUpdate={onUpdate} onDelete={onDelete} />)}</div>}
  </div>
);

const LeadCard = ({ lead, onUpdate, onDelete }: { lead: Lead; onUpdate: (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => void; onDelete: (id: string) => void }) => {
  const [note, setNote] = useState(lead.admin_notes ?? "");

  useEffect(() => setNote(lead.admin_notes ?? ""), [lead.admin_notes]);

  return <article className="glass p-5 sm:p-7"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-3"><h3 className="text-xl">{lead.name}</h3><span className="chip border-primary/40 text-primary">{lead.inquiry_type}</span></div><div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground"><a className="inline-flex items-center gap-1 hover:text-foreground" href={`mailto:${lead.email}`}><Mail className="h-3.5 w-3.5" />{lead.email}</a>{lead.phone && <span>{lead.phone}</span>}<span>{formatDate(lead.created_at)}</span></div></div><Button variant="ghost" size="sm" onClick={() => onDelete(lead.id)} aria-label={`Delete lead from ${lead.name}`}><Trash2 className="h-4 w-4 text-destructive" /></Button></div><p className="mt-5 whitespace-pre-line border-l-2 border-primary/40 pl-4 text-sm leading-6 text-muted-foreground">{lead.message}</p><div className="mt-6 grid gap-4 border-t border-border pt-5 md:grid-cols-[180px_1fr_auto] md:items-end"><label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Status<select className="lux-field text-sm normal-case tracking-normal" value={lead.status} onChange={(event) => onUpdate(lead.id, { status: event.target.value as ContactStatus })}><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option><option value="archived">Archived</option></select></label><label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Internal note<Textarea className="min-h-10 resize-y text-sm normal-case tracking-normal" value={note} onChange={(event) => setNote(event.target.value)} onBlur={() => { if (note !== (lead.admin_notes ?? "")) onUpdate(lead.id, { admin_notes: note }); }} placeholder="Add an internal note" /></label><span className="hidden text-right text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:block">Admin only</span></div></article>;
};

const RolesPanel = ({ roles, newUserId, newRole, onUserIdChange, onRoleChange, onSubmit, onRemove }: { roles: Role[]; newUserId: string; newRole: "admin" | "user"; onUserIdChange: (value: string) => void; onRoleChange: (value: "admin" | "user") => void; onSubmit: (event: React.FormEvent<HTMLFormElement>) => void; onRemove: (role: Role) => void }) => (
  <div className="space-y-8">
    <div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Access registry</p><h2 className="mt-2 text-3xl">Manage roles</h2><p className="mt-2 max-w-2xl text-sm text-muted-foreground">Assign access using the authenticated user ID. The database validates every role change against the current administrator session.</p></div>
    <form onSubmit={onSubmit} className="glass grid gap-5 p-5 sm:grid-cols-[1fr_160px_auto] sm:items-end sm:p-7"><label className="grid gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">User ID<input className="lux-field text-sm normal-case tracking-normal" value={newUserId} onChange={(event) => onUserIdChange(event.target.value)} placeholder="UUID" /></label><label className="grid gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role<select className="lux-field text-sm normal-case tracking-normal" value={newRole} onChange={(event) => onRoleChange(event.target.value as "admin" | "user")}><option value="admin">Admin</option><option value="user">User</option></select></label><Button type="submit" className="uppercase tracking-[0.15em]"><UserPlus className="h-4 w-4" /> Assign role</Button></form>
    <div className="space-y-3">{roles.map((role) => <article key={role.id} className="glass flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><span className="flex h-10 w-10 items-center justify-center border border-primary/40 bg-primary/10 text-primary">{role.role === "admin" ? <Shield className="h-4 w-4" /> : <Check className="h-4 w-4" />}</span><div><p className="text-sm font-medium text-foreground">{role.role.toUpperCase()}</p><p className="mt-1 break-all font-mono text-xs text-muted-foreground">{role.user_id}</p></div></div><div className="flex items-center justify-between gap-4 sm:justify-end"><span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{formatDate(role.created_at)}</span><Button variant="ghost" size="sm" onClick={() => onRemove(role)} aria-label={`Remove ${role.role} role`}><UserMinus className="h-4 w-4 text-destructive" /></Button></div></article>)}</div>
  </div>
);

const Field = ({ label, value, onChange, type = "text" }: { label: string; value: string; onChange: (value: string) => void; type?: string }) => <label className="grid gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{label}<input className="lux-field text-sm normal-case tracking-normal" type={type} value={value} onChange={(event) => onChange(event.target.value)} /></label>;

export default AdminDashboard;