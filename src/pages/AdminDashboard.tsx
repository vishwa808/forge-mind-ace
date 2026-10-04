import { useEffect, useMemo, useState, type FormEvent } from "react";
import { Link, NavLink, useLocation, useNavigate } from "react-router-dom";
import {
  Activity,
  BriefcaseBusiness,
  Check,
  ClipboardList,
  LayoutDashboard,
  LogOut,
  Mail,
  Moon,
  RefreshCw,
  Save,
  Settings2,
  Shield,
  Sun,
  Trash2,
  UserCircle,
  UserMinus,
  UserPlus,
  Users,
  X,
} from "lucide-react";
import { toast } from "sonner";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarInset,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarProvider,
  SidebarSeparator,
  SidebarTrigger,
  useSidebar,
} from "@/components/ui/sidebar";
import { Separator } from "@/components/ui/separator";
import { Switch } from "@/components/ui/switch";
import { Textarea } from "@/components/ui/textarea";
import { useAuth } from "@/components/AuthProvider";
import { useLuxuryTheme } from "@/components/theme/ThemeContext";
import { getSupabase } from "@/integrations/supabase/client";
import { site } from "@/lib/site";
import { SEO } from "@/components/SEO";

type ContactStatus = "new" | "in_progress" | "resolved" | "archived";
type PortalView = "dashboard" | "openings" | "leads" | "roles" | "profile" | "settings";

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

const emptyOpening = (): Omit<Opening, "id"> => ({
  title: "",
  department: "",
  location: "",
  employment_type: "Full-time",
  description: "",
  apply_email: site.contact.email.split(",")[0] ?? "",
  active: true,
});

const workspaceItems = [
  { to: "/admin", label: "Dashboard", icon: LayoutDashboard, end: true },
  { to: "/admin/openings", label: "Openings", icon: BriefcaseBusiness },
  { to: "/admin/leads", label: "Leads", icon: ClipboardList },
  { to: "/admin/roles", label: "Roles & access", icon: Shield },
];

const accountItems = [
  { to: "/admin/profile", label: "Profile", icon: UserCircle },
  { to: "/admin/settings", label: "Settings", icon: Settings2 },
];

const formatDate = (value: string) => new Intl.DateTimeFormat("en-IN", { dateStyle: "medium", timeStyle: "short" }).format(new Date(value));

const viewFromPath = (pathname: string): PortalView => {
  if (pathname === "/admin" || pathname === "/admin/") return "dashboard";
  if (pathname.startsWith("/admin/openings")) return "openings";
  if (pathname.startsWith("/admin/leads")) return "leads";
  if (pathname.startsWith("/admin/roles")) return "roles";
  if (pathname.startsWith("/admin/profile")) return "profile";
  return "settings";
};

const AdminDashboard = () => {
  const { user, signOut, refreshRole } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();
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
    const sb = getSupabase();
    if (!sb) { toast.error("Database not configured."); setLoading(false); return; }
    setLoading(true);
    const [openingResult, leadResult, roleResult] = await Promise.all([
      sb.from("careers_open_roles").select("*").order("created_at", { ascending: false }),
      sb.from("contact_submissions").select("*").order("created_at", { ascending: false }),
      sb.from("user_roles").select("*").order("created_at", { ascending: false }),
    ]);
    if (openingResult.error || leadResult.error || roleResult.error) toast.error("Some portal data could not be loaded.");
    setOpenings((openingResult.data as Opening[]) ?? []);
    setLeads((leadResult.data as Lead[]) ?? []);
    setRoles((roleResult.data as Role[]) ?? []);
    setLoading(false);
  };

  useEffect(() => { void loadData(); }, []);

  const saveOpening = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!opening.title.trim() || !opening.description.trim()) {
      toast.error("Title and job description are required.");
      return;
    }
    setSaving(true);
    const payload = {
      ...opening,
      title: opening.title.trim(),
      description: opening.description.trim(),
      department: opening.department?.trim() || null,
      location: opening.location?.trim() || null,
      employment_type: opening.employment_type?.trim() || null,
      apply_email: opening.apply_email?.trim() || null,
    };
    const sb = getSupabase();
    if (!sb) { toast.error("Database not configured."); setSaving(false); return; }
    const result = editingId
      ? await sb.from("careers_open_roles").update(payload).eq("id", editingId)
      : await sb.from("careers_open_roles").insert(payload);
    setSaving(false);
    if (result.error) { toast.error(result.error.message); return; }
    toast.success(editingId ? "Opening updated." : "Opening published.");
    setOpening(emptyOpening());
    setEditingId(null);
    await loadData();
  };

  const deleteOpening = async (id: string) => {
    const sb = getSupabase();
    if (!sb) return;
    if (!window.confirm("Remove this opening from the careers pipeline?")) return;
    const { error } = await sb.from("careers_open_roles").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    toast.success("Opening removed.");
    await loadData();
  };

  const toggleOpening = async (item: Opening) => {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("careers_open_roles").update({ active: !item.active }).eq("id", item.id);
    if (error) { toast.error(error.message); return; }
    setOpenings((items) => items.map((current) => current.id === item.id ? { ...current, active: !item.active } : current));
  };

  const updateLead = async (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => {
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("contact_submissions").update(patch).eq("id", id);
    if (error) { toast.error(error.message); return; }
    setLeads((items) => items.map((lead) => lead.id === id ? { ...lead, ...patch } : lead));
    toast.success("Lead updated.");
  };

  const deleteLead = async (id: string) => {
    const sb = getSupabase();
    if (!sb) return;
    if (!window.confirm("Delete this lead permanently?")) return;
    const { error } = await sb.from("contact_submissions").delete().eq("id", id);
    if (error) { toast.error(error.message); return; }
    setLeads((items) => items.filter((lead) => lead.id !== id));
    toast.success("Lead deleted.");
  };

  const addRole = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const userId = newUserId.trim();
    if (!userId) { toast.error("Enter a user ID."); return; }
    const sb = getSupabase();
    if (!sb) { toast.error("Database not configured."); return; }
    const { error } = await sb.from("user_roles").insert({ user_id: userId, role: newRole });
    if (error) { toast.error(error.message); return; }
    setNewUserId("");
    toast.success("Role assigned.");
    await loadData();
  };

  const removeRole = async (role: Role) => {
    if (!window.confirm(`Remove ${role.role} access for this user?`)) return;
    const sb = getSupabase();
    if (!sb) return;
    const { error } = await sb.from("user_roles").delete().eq("id", role.id);
    if (error) { toast.error(error.message); return; }
    setRoles((items) => items.filter((item) => item.id !== role.id));
    await refreshRole();
    toast.success("Role removed.");
  };

  const activeView = viewFromPath(location.pathname);
  const initial = (user?.email?.[0] ?? "A").toUpperCase();
  const filteredLeads = useMemo(() => leadFilter === "all" ? leads : leads.filter((lead) => lead.status === leadFilter), [leadFilter, leads]);
  const title = activeView === "dashboard" ? "Dashboard" : activeView === "openings" ? "Openings" : activeView === "leads" ? "Leads" : activeView === "roles" ? "Roles & access" : activeView === "profile" ? "Profile" : "Settings";

  return (
      <SidebarProvider defaultOpen>
        <SEO title="Admin Dashboard" description="Manage company hiring and access controls for A Square Innovations." path="/admin" />
        <AdminSidebar userEmail={user?.email ?? ""} initial={initial} counts={{ openings: openings.filter((item) => item.active).length, leads: leads.filter((item) => item.status === "new").length }} onSignOut={() => void signOut()} />
        <h1 className="sr-only">Admin Dashboard - A Square Innovations</h1>
        <SidebarInset>
        <header className="sticky top-0 z-20 flex h-16 shrink-0 items-center justify-between border-b border-border bg-background/95 px-4 backdrop-blur-sm sm:px-8">
          <div className="flex items-center gap-3"><SidebarTrigger aria-label="Toggle admin sidebar" /><Separator orientation="vertical" className="hidden h-5 sm:block" /><div><p className="text-[10px] uppercase tracking-[0.28em] text-primary">A Square / command center</p><p className="mt-1 text-sm font-medium text-foreground">{title}</p></div></div>
          <div className="flex items-center gap-2 sm:gap-4"><Button variant="ghost" size="sm" onClick={() => void loadData()} aria-label="Refresh portal data"><RefreshCw className="h-4 w-4" /><span className="hidden sm:inline">Refresh</span></Button><Button variant="outline" size="sm" asChild><Link to="/">View site</Link></Button><Avatar className="h-9 w-9 border border-primary/40 bg-primary/10"><AvatarFallback className="bg-transparent text-primary">{initial}</AvatarFallback></Avatar></div>
        </header>
        <main className="min-h-[calc(100svh-4rem)] bg-background px-4 py-6 sm:px-8 sm:py-8 lg:px-10" aria-live="polite"><div className="mx-auto max-w-7xl">{loading ? <div className="glass p-10 text-center text-sm text-muted-foreground">Loading portal data…</div> : <>{activeView === "dashboard" && <DashboardPanel openings={openings} leads={leads} roles={roles} onNavigate={navigate} />}{activeView === "openings" && <OpeningsPanel openings={openings} opening={opening} editingId={editingId} saving={saving} onChange={setOpening} onSubmit={saveOpening} onCancel={() => { setOpening(emptyOpening()); setEditingId(null); }} onEdit={(item) => { setEditingId(item.id); setOpening({ title: item.title, department: item.department ?? "", location: item.location ?? "", employment_type: item.employment_type ?? "", description: item.description, apply_email: item.apply_email ?? "", active: item.active }); window.scrollTo({ top: 0, behavior: "smooth" }); }} onDelete={deleteOpening} onToggle={toggleOpening} />}{activeView === "leads" && <LeadsPanel leads={filteredLeads} filter={leadFilter} onFilterChange={setLeadFilter} onUpdate={updateLead} onDelete={deleteLead} />}{activeView === "roles" && <RolesPanel roles={roles} newUserId={newUserId} newRole={newRole} onUserIdChange={setNewUserId} onRoleChange={setNewRole} onSubmit={addRole} onRemove={removeRole} />}{activeView === "profile" && <ProfilePanel userEmail={user?.email ?? ""} initial={initial} />}{activeView === "settings" && <SettingsPanel onRefresh={() => void loadData()} onSignOut={() => void signOut()} />}</>}</div></main>
      </SidebarInset>
    </SidebarProvider>
  );
};

const AdminSidebar = ({ userEmail, initial, counts, onSignOut }: { userEmail: string; initial: string; counts: { openings: number; leads: number }; onSignOut: () => void }) => {
  const { state } = useSidebar();
  return <Sidebar collapsible="icon"><SidebarHeader className="p-4"><div className="flex items-center gap-3 overflow-hidden"><span className="flex h-9 w-9 shrink-0 items-center justify-center border border-primary/50 bg-primary/10 text-sm font-semibold text-primary">AS</span><div className="min-w-0 group-data-[collapsible=icon]:hidden"><p className="truncate text-sm font-semibold text-foreground">A Square</p><p className="mt-0.5 text-[9px] uppercase tracking-[0.22em] text-muted-foreground">Admin portal</p></div></div></SidebarHeader><SidebarSeparator /><SidebarContent><SidebarGroup><SidebarGroupLabel>Workspace</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>{workspaceItems.map(({ to, label, icon: Icon, end }) => <SidebarMenuItem key={to}><SidebarMenuButton asChild tooltip={label}><NavLink to={to} end={end} className={({ isActive }) => isActive ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : undefined}><Icon /><span>{label}</span></NavLink></SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu></SidebarGroupContent></SidebarGroup><SidebarGroup><SidebarGroupLabel>Account</SidebarGroupLabel><SidebarGroupContent><SidebarMenu>{accountItems.map(({ to, label, icon: Icon }) => <SidebarMenuItem key={to}><SidebarMenuButton asChild tooltip={label}><NavLink to={to} className={({ isActive }) => isActive ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground" : undefined}><Icon /><span>{label}</span></NavLink></SidebarMenuButton></SidebarMenuItem>)}</SidebarMenu></SidebarGroupContent></SidebarGroup><SidebarGroup className="mt-auto group-data-[collapsible=icon]:hidden"><SidebarGroupLabel>Live inventory</SidebarGroupLabel><SidebarGroupContent><div className="space-y-2 px-2 py-2 text-xs text-muted-foreground"><p className="flex justify-between"><span>Active openings</span><strong className="text-foreground">{counts.openings}</strong></p><p className="flex justify-between"><span>New leads</span><strong className="text-foreground">{counts.leads}</strong></p></div></SidebarGroupContent></SidebarGroup></SidebarContent><SidebarFooter className="p-3"><div className="flex items-center gap-3 overflow-hidden border-t border-sidebar-border pt-3"><Avatar className="h-8 w-8 shrink-0 border border-primary/40"><AvatarFallback className="bg-primary/10 text-xs text-primary">{initial}</AvatarFallback></Avatar><div className="min-w-0 flex-1 group-data-[collapsible=icon]:hidden"><p className="truncate text-xs font-medium text-sidebar-foreground">Administrator</p><p className="truncate text-[10px] text-sidebar-foreground/60">{userEmail}</p></div><Button variant="ghost" size="icon" className="h-8 w-8 shrink-0 group-data-[collapsible=icon]:hidden" onClick={onSignOut} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button></div>{state === "collapsed" && <Button variant="ghost" size="icon" className="mt-2 h-8 w-full" onClick={onSignOut} aria-label="Sign out"><LogOut className="h-4 w-4" /></Button>}</SidebarFooter></Sidebar>;
};

const DashboardPanel = ({ openings, leads, roles, onNavigate }: { openings: Opening[]; leads: Lead[]; roles: Role[]; onNavigate: (path: string) => void }) => {
  const stats = [{ label: "Active openings", value: openings.filter((item) => item.active).length, detail: `${openings.length} total records`, icon: BriefcaseBusiness, path: "/admin/openings" }, { label: "New leads", value: leads.filter((item) => item.status === "new").length, detail: `${leads.length} all inquiries`, icon: ClipboardList, path: "/admin/leads" }, { label: "Administrators", value: roles.filter((item) => item.role === "admin").length, detail: `${roles.length} assigned roles`, icon: Users, path: "/admin/roles" }, { label: "Response queue", value: leads.filter((item) => item.status === "in_progress").length, detail: "In progress", icon: Activity, path: "/admin/leads" }];
  return <div className="space-y-8"><div className="flex flex-col justify-between gap-5 border-b border-border pb-7 md:flex-row md:items-end"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Operator overview</p><h1 className="mt-2 text-4xl text-foreground sm:text-5xl">Good to see you.</h1><p className="mt-2 max-w-xl text-sm text-muted-foreground">A focused view of hiring activity, inbound interest and access across the company.</p></div><Button onClick={() => onNavigate("/admin/openings")}><BriefcaseBusiness className="h-4 w-4" /> Publish opening</Button></div><div className="grid gap-px border border-border bg-border sm:grid-cols-2 xl:grid-cols-4">{stats.map(({ label, value, detail, icon: Icon, path }) => <Button key={label} variant="ghost" onClick={() => onNavigate(path)} className="group h-auto items-start justify-start bg-card p-5 text-left hover:bg-secondary"><span className="flex w-full items-center justify-between"><span className="text-[10px] uppercase tracking-[0.2em] text-muted-foreground">{label}</span><Icon className="h-4 w-4 text-primary" /></span><span className="mt-6 text-4xl font-normal text-foreground">{value}</span><span className="mt-2 text-xs font-normal text-muted-foreground">{detail}</span><span className="mt-5 text-[10px] font-normal uppercase tracking-[0.18em] text-primary opacity-0 transition-opacity group-hover:opacity-100">Open view →</span></Button>)}</div><div className="grid gap-8 lg:grid-cols-[1.35fr_1fr]"><section className="glass p-5 sm:p-7"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[0.28em] text-primary">Latest signal</p><h2 className="mt-2 text-2xl">Recent inquiries</h2></div><Button variant="ghost" size="sm" onClick={() => onNavigate("/admin/leads")}>View all</Button></div>{leads.length === 0 ? <p className="mt-8 text-sm text-muted-foreground">No contact submissions yet.</p> : <div className="mt-6 divide-y divide-border">{leads.slice(0, 4).map((lead) => <div key={lead.id} className="flex items-center justify-between gap-4 py-4 first:pt-0"><div className="min-w-0"><p className="truncate text-sm font-medium text-foreground">{lead.name}</p><p className="mt-1 truncate text-xs text-muted-foreground">{lead.inquiry_type} · {lead.email}</p></div><span className="chip shrink-0 border-primary/40 text-primary">{lead.status.replace("_", " ")}</span></div>)}</div>}</section><section className="glass p-5 sm:p-7"><div className="flex items-start justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[0.28em] text-primary">Hiring pulse</p><h2 className="mt-2 text-2xl">Live openings</h2></div><Button variant="ghost" size="sm" onClick={() => onNavigate("/admin/openings")}>Manage</Button></div>{openings.length === 0 ? <p className="mt-8 text-sm text-muted-foreground">No openings published.</p> : <div className="mt-6 space-y-4">{openings.slice(0, 4).map((item) => <div key={item.id} className="flex items-start gap-3 border-b border-border pb-4 last:border-0 last:pb-0"><span className={`mt-1 h-2 w-2 shrink-0 ${item.active ? "bg-primary" : "bg-muted"}`} /><div><p className="text-sm font-medium text-foreground">{item.title}</p><p className="mt-1 text-xs text-muted-foreground">{item.active ? "Visible on careers" : "Hidden from careers"}</p></div></div>)}</div>}</section></div></div>;
};

const ProfilePanel = ({ userEmail, initial }: { userEmail: string; initial: string }) => <div className="max-w-3xl space-y-8"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Account identity</p><h1 className="mt-2 text-4xl">Profile</h1><p className="mt-2 text-sm text-muted-foreground">Your administrator identity and access level.</p></div><section className="glass p-6 sm:p-8"><div className="flex flex-col gap-6 border-b border-border pb-7 sm:flex-row sm:items-center"><Avatar className="h-20 w-20 border border-primary/50 bg-primary/10"><AvatarFallback className="bg-transparent text-2xl text-primary">{initial}</AvatarFallback></Avatar><div><p className="text-[10px] uppercase tracking-[0.25em] text-primary">Administrator</p><h2 className="mt-2 break-all text-2xl text-foreground">{userEmail}</h2><p className="mt-2 text-sm text-muted-foreground">Authenticated operator account</p></div></div><dl className="grid gap-5 pt-7 sm:grid-cols-2"><div><dt className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Access scope</dt><dd className="mt-2 text-sm text-foreground">Openings, leads and roles</dd></div><div><dt className="text-[10px] uppercase tracking-[0.22em] text-muted-foreground">Account type</dt><dd className="mt-2 text-sm text-foreground">Cloud administrator</dd></div></dl></section></div>;

const SettingsPanel = ({ onRefresh, onSignOut }: { onRefresh: () => void; onSignOut: () => void }) => {
  const { mode, setMode } = useLuxuryTheme();
  return <div className="max-w-3xl space-y-8"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Portal controls</p><h1 className="mt-2 text-4xl">Settings</h1><p className="mt-2 text-sm text-muted-foreground">Tune the portal experience and manage your active session.</p></div><section className="glass p-6 sm:p-8"><div className="flex items-start justify-between gap-6 border-b border-border pb-6"><div><p className="text-[10px] uppercase tracking-[0.25em] text-primary">Appearance</p><h2 className="mt-2 text-xl">Interface mode</h2><p className="mt-2 text-sm text-muted-foreground">Choose the visual mode for this browser.</p></div><span className="flex h-10 w-10 items-center justify-center border border-primary/40 bg-primary/10 text-primary">{mode === "dark" ? <Moon className="h-4 w-4" /> : <Sun className="h-4 w-4" />}</span></div><div className="flex items-center justify-between gap-5 pt-6"><div><p className="text-sm font-medium text-foreground">Dark command center</p><p className="mt-1 text-xs text-muted-foreground">Use the midnight editorial interface.</p></div><Switch checked={mode === "dark"} onCheckedChange={(checked) => setMode(checked ? "dark" : "light")} aria-label="Toggle dark command center mode" /></div></section><section className="glass p-6 sm:p-8"><p className="text-[10px] uppercase tracking-[0.25em] text-primary">Session</p><h2 className="mt-2 text-xl">Operator actions</h2><div className="mt-6 flex flex-col gap-3 sm:flex-row"><Button variant="outline" onClick={onRefresh}><RefreshCw className="h-4 w-4" /> Refresh data</Button><Button variant="ghost" onClick={onSignOut}><LogOut className="h-4 w-4" /> Sign out</Button></div></section></div>;
};

const OpeningsPanel = ({ openings, opening, editingId, saving, onChange, onSubmit, onCancel, onEdit, onDelete, onToggle }: { openings: Opening[]; opening: Omit<Opening, "id">; editingId: string | null; saving: boolean; onChange: (value: Omit<Opening, "id">) => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onCancel: () => void; onEdit: (opening: Opening) => void; onDelete: (id: string) => void; onToggle: (opening: Opening) => void }) => <div className="space-y-8"><div className="flex items-end justify-between gap-4"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Careers pipeline</p><h1 className="mt-2 text-4xl">Manage openings</h1></div><span className="text-xs text-muted-foreground">{openings.length} total records</span></div><form onSubmit={onSubmit} className="glass grid gap-5 p-5 sm:p-7"><div className="flex items-center justify-between border-b border-border pb-4"><h2 className="text-lg">{editingId ? "Edit opening" : "Publish an opening"}</h2>{editingId && <Button type="button" variant="ghost" size="sm" onClick={onCancel}><X className="h-4 w-4" /> Cancel</Button>}</div><div className="grid gap-5 sm:grid-cols-2"><Field label="Title *" value={opening.title} onChange={(value) => onChange({ ...opening, title: value })} /><Field label="Department" value={opening.department ?? ""} onChange={(value) => onChange({ ...opening, department: value })} /><Field label="Location" value={opening.location ?? ""} onChange={(value) => onChange({ ...opening, location: value })} /><Field label="Employment type" value={opening.employment_type ?? ""} onChange={(value) => onChange({ ...opening, employment_type: value })} /><Field label="Apply email" type="email" value={opening.apply_email ?? ""} onChange={(value) => onChange({ ...opening, apply_email: value })} /><label className="flex items-center gap-3 self-end pb-3 text-sm text-foreground"><input type="checkbox" checked={opening.active} onChange={(event) => onChange({ ...opening, active: event.target.checked })} /> Visible on careers page</label></div><label className="grid gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">Job description<textarea className="lux-field min-h-40 resize-y text-sm normal-case tracking-normal" value={opening.description} onChange={(event) => onChange({ ...opening, description: event.target.value })} required /></label><Button type="submit" className="w-fit uppercase tracking-[0.18em]" disabled={saving}><Save className="h-4 w-4" /> {saving ? "Saving" : editingId ? "Save changes" : "Publish opening"}</Button></form><div className="space-y-3">{openings.map((item) => <article key={item.id} className="glass flex flex-col gap-4 p-5 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-3"><h2 className="text-lg">{item.title}</h2><span className={`chip ${item.active ? "border-primary/50 text-primary" : "border-border text-muted-foreground"}`}>{item.active ? "Live" : "Hidden"}</span></div><p className="mt-2 text-xs uppercase tracking-[0.18em] text-muted-foreground">{[item.department, item.location, item.employment_type].filter(Boolean).join(" · ") || "No metadata"}</p><p className="mt-3 line-clamp-2 whitespace-pre-line text-sm text-muted-foreground">{item.description}</p></div><div className="flex shrink-0 flex-wrap gap-2"><Button variant="outline" size="sm" onClick={() => onToggle(item)}>{item.active ? "Hide" : "Publish"}</Button><Button variant="outline" size="sm" onClick={() => onEdit(item)}><Save className="h-4 w-4" /> Edit</Button><Button variant="ghost" size="sm" onClick={() => onDelete(item.id)} aria-label={`Delete ${item.title}`}><Trash2 className="h-4 w-4 text-destructive" /></Button></div></article>)}</div></div>;

const LeadsPanel = ({ leads, filter, onFilterChange, onUpdate, onDelete }: { leads: Lead[]; filter: "all" | ContactStatus; onFilterChange: (value: "all" | ContactStatus) => void; onUpdate: (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => void; onDelete: (id: string) => void }) => <div className="space-y-8"><div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Contact pipeline</p><h1 className="mt-2 text-4xl">Review leads</h1></div><select className="lux-field max-w-[180px]" value={filter} onChange={(event) => onFilterChange(event.target.value as "all" | ContactStatus)}><option value="all">All statuses</option><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option><option value="archived">Archived</option></select></div>{leads.length === 0 ? <div className="glass p-10 text-center text-sm text-muted-foreground">No leads match this filter.</div> : <div className="space-y-4">{leads.map((lead) => <LeadCard key={lead.id} lead={lead} onUpdate={onUpdate} onDelete={onDelete} />)}</div>}</div>;

const LeadCard = ({ lead, onUpdate, onDelete }: { lead: Lead; onUpdate: (id: string, patch: Partial<Pick<Lead, "status" | "admin_notes">>) => void; onDelete: (id: string) => void }) => { const [note, setNote] = useState(lead.admin_notes ?? ""); useEffect(() => setNote(lead.admin_notes ?? ""), [lead.admin_notes]); return <article className="glass p-5 sm:p-7"><div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between"><div><div className="flex flex-wrap items-center gap-3"><h2 className="text-xl">{lead.name}</h2><span className="chip border-primary/40 text-primary">{lead.inquiry_type}</span></div><div className="mt-2 flex flex-wrap gap-x-5 gap-y-1 text-xs text-muted-foreground"><a className="inline-flex items-center gap-1 hover:text-foreground" href={`mailto:${lead.email}`}><Mail className="h-3.5 w-3.5" />{lead.email}</a>{lead.phone && <span>{lead.phone}</span>}<span>{formatDate(lead.created_at)}</span></div></div><Button variant="ghost" size="sm" onClick={() => onDelete(lead.id)} aria-label={`Delete lead from ${lead.name}`}><Trash2 className="h-4 w-4 text-destructive" /></Button></div><p className="mt-5 whitespace-pre-line border-l-2 border-primary/40 pl-4 text-sm leading-6 text-muted-foreground">{lead.message}</p><div className="mt-6 grid gap-4 border-t border-border pt-5 md:grid-cols-[180px_1fr_auto] md:items-end"><label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Status<select className="lux-field text-sm normal-case tracking-normal" value={lead.status} onChange={(event) => onUpdate(lead.id, { status: event.target.value as ContactStatus })}><option value="new">New</option><option value="in_progress">In progress</option><option value="resolved">Resolved</option><option value="archived">Archived</option></select></label><label className="grid gap-2 text-[10px] uppercase tracking-[0.2em] text-muted-foreground">Internal note<Textarea className="min-h-10 resize-y text-sm normal-case tracking-normal" value={note} onChange={(event) => setNote(event.target.value)} onBlur={() => { if (note !== (lead.admin_notes ?? "")) onUpdate(lead.id, { admin_notes: note }); }} placeholder="Add an internal note" /></label><span className="hidden text-right text-[10px] uppercase tracking-[0.18em] text-muted-foreground md:block">Admin only</span></div></article>; };

const RolesPanel = ({ roles, newUserId, newRole, onUserIdChange, onRoleChange, onSubmit, onRemove }: { roles: Role[]; newUserId: string; newRole: "admin" | "user"; onUserIdChange: (value: string) => void; onRoleChange: (value: "admin" | "user") => void; onSubmit: (event: FormEvent<HTMLFormElement>) => void; onRemove: (role: Role) => void }) => <div className="space-y-8"><div><p className="text-[10px] uppercase tracking-[0.3em] text-primary">Access registry</p><h1 className="mt-2 text-4xl">Manage roles</h1><p className="mt-2 max-w-2xl text-sm text-muted-foreground">Assign access using the authenticated user ID. Cloud policies validate every role change against the current administrator session.</p></div><form onSubmit={onSubmit} className="glass grid gap-5 p-5 sm:grid-cols-[1fr_160px_auto] sm:items-end sm:p-7"><Field label="User ID" value={newUserId} onChange={onUserIdChange} placeholder="UUID" /><label className="grid gap-2 text-[10px] uppercase tracking-[0.25em] text-muted-foreground">Role<select className="lux-field text-sm normal-case tracking-normal" value={newRole} onChange={(event) => onRoleChange(event.target.value as "admin" | "user")}><option value="admin">Admin</option><option value="user">User</option></select></label><Button type="submit" className="uppercase tracking-[0.15em]"><UserPlus className="h-4 w-4" /> Assign role</Button></form><div className="space-y-3">{roles.map((role) => <article key={role.id} className="glass flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between"><div className="flex items-center gap-4"><span className="flex h-10 w-10 items-center justify-center border border-primary/40 bg-primary/10 text-primary">{role.role === "admin" ? <Shield className="h-4 w-4" /> : <Check className="h-4 w-4" />}</span><div><p className="text-sm font-medium text-foreground">{role.role.toUpperCase()}</p><p className="mt-1 break-all font-mono text-xs text-muted-foreground">{role.user_id}</p></div></div><div className="flex items-center justify-between gap-4 sm:justify-end"><span className="text-[10px] uppercase tracking-[0.18em] text-muted-foreground">{formatDate(role.created_at)}</span><Button variant="ghost" size="sm" onClick={() => onRemove(role)} aria-label={`Remove ${role.role} role`}><UserMinus className="h-4 w-4 text-destructive" /></Button></div></article>)}</div></div>;

const Field = ({ label, value, onChange, type = "text", placeholder }: { label: string; value: string; onChange: (value: string) => void; type?: string; placeholder?: string }) => <label className="grid gap-2 text-[10px] uppercase tracking-[0.28em] text-muted-foreground">{label}<input className="lux-field text-sm normal-case tracking-normal" type={type} value={value} placeholder={placeholder} onChange={(event) => onChange(event.target.value)} /></label>;

export default AdminDashboard;