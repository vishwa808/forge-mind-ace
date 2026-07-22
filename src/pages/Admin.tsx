import { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { supabase } from "@/integrations/supabase/client";
import { Section } from "@/components/Section";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { toast } from "sonner";
import { LogOut, ShieldAlert, ArrowUpRight, Download, Search } from "lucide-react";
import { SEO } from "@/components/SEO";

const Admin = () => {
  const navigate = useNavigate();
  const [state, setState] = useState<"loading" | "noauth" | "noadmin" | "ok">("loading");
  const [contacts, setContacts] = useState<any[]>([]);
  const [apps, setApps] = useState<any[]>([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    (async () => {
      const { data: sess } = await supabase.auth.getSession();
      if (!sess.session) { setState("noauth"); return; }
      const uid = sess.session.user.id;
      const { data: roles } = await supabase.from("user_roles").select("role").eq("user_id", uid);
      const isAdminRole = (roles ?? []).some((r: any) => r.role === "admin");
      // Also check Supreme flag in user metadata
      const { data: { user } } = await supabase.auth.getUser();
      const isSupreme = user?.user_metadata?.role === "supreme";
      const isAdmin = isAdminRole || isSupreme;
      if (!isAdmin) { setState("noadmin"); return; }

      const [{ data: c }, { data: a }] = await Promise.all([
        supabase.from("contact_submissions").select("*").order("created_at", { ascending: false }).limit(200),
        supabase.from("program_applications").select("*").order("created_at", { ascending: false }).limit(200),
      ]);
      setContacts(c ?? []);
      setApps(a ?? []);
      setState("ok");
    })();
  }, []);

  const signOut = async () => {
    await supabase.auth.signOut();
    toast.success("Signed out");
    navigate("/auth");
  };

  const exportCsv = (filename: string, rows: any[]) => {
    if (!rows || !rows.length) { toast.error("No records to export"); return; }
    const keys = Object.keys(rows[0]);
    const csvContent = [
      keys.join(","),
      ...rows.map((row) =>
        keys.map((k) => `"${String(row[k] ?? "").replace(/"/g, '""')}"`).join(",")
      ),
    ].join("\n");

    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${filename}_${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
    toast.success("Export downloaded");
  };

  const filteredContacts = contacts.filter((c) =>
    !search ||
    c.name?.toLowerCase().includes(search.toLowerCase()) ||
    c.email?.toLowerCase().includes(search.toLowerCase()) ||
    c.message?.toLowerCase().includes(search.toLowerCase())
  );

  const filteredApps = apps.filter((a) =>
    !search ||
    a.full_name?.toLowerCase().includes(search.toLowerCase()) ||
    a.email?.toLowerCase().includes(search.toLowerCase()) ||
    a.program_name?.toLowerCase().includes(search.toLowerCase())
  );

  if (state === "loading") return <Section><p className="text-center text-muted-foreground">Loading…</p></Section>;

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
            Your account does not have admin privileges. Ask a project owner to grant you the <code className="text-primary">admin</code> role in <code className="text-primary">user_roles</code> or ensure your metadata has role: supreme.
          </p>
          <Button onClick={signOut} variant="outline" className="mt-5">Sign out</Button>
        </div>
      </Section>
    );
  }

  return (
    <>
      <SEO title="Admin Console" path="/admin" />

      <Section eyebrow="Admin" title="Inquiries & applications">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
          <div className="relative w-full max-w-xs">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              placeholder="Filter records…"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 text-xs"
            />
          </div>

          <div className="flex gap-2">
            <Button variant="outline" onClick={signOut} size="sm">
              <LogOut className="mr-1 h-4 w-4" /> Sign out
            </Button>
          </div>
        </div>

        <Tabs defaultValue="contacts">
          <TabsList>
            <TabsTrigger value="contacts">Contact ({filteredContacts.length})</TabsTrigger>
            <TabsTrigger value="apps">Applications ({filteredApps.length})</TabsTrigger>
          </TabsList>

          <TabsContent value="contacts" className="mt-6">
            <div className="mb-3 flex flex-wrap justify-between gap-2">
              <Button size="sm" variant="outline" onClick={() => exportCsv("contact_submissions", contacts)}>
                <Download className="mr-1 h-3.5 w-3.5" /> Export CSV
              </Button>
              <Button asChild variant="outline" size="sm">
                <Link to="/admin/contacts">Open full manager <ArrowUpRight className="ml-1 h-4 w-4" /></Link>
              </Button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>When</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Message</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredContacts.map((c) => (
                    <TableRow key={c.id}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">{new Date(c.created_at).toLocaleString()}</TableCell>
                      <TableCell>{c.name}</TableCell>
                      <TableCell><a className="text-primary hover:underline" href={`mailto:${c.email}`}>{c.email}</a></TableCell>
                      <TableCell><span className="chip">{c.inquiry_type}</span></TableCell>
                      <TableCell className="max-w-md whitespace-pre-line text-sm text-muted-foreground">{c.message}</TableCell>
                    </TableRow>
                  ))}
                  {filteredContacts.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No submissions found.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>

          <TabsContent value="apps" className="mt-6">
            <div className="mb-3 flex justify-start">
              <Button size="sm" variant="outline" onClick={() => exportCsv("program_applications", apps)}>
                <Download className="mr-1 h-3.5 w-3.5" /> Export CSV
              </Button>
            </div>
            <div className="overflow-x-auto rounded-xl border border-border">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>When</TableHead>
                    <TableHead>Program</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Email</TableHead>
                    <TableHead>Motivation</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredApps.map((a) => (
                    <TableRow key={a.id}>
                      <TableCell className="whitespace-nowrap text-xs text-muted-foreground">{new Date(a.created_at).toLocaleString()}</TableCell>
                      <TableCell>
                        <div className="font-medium">{a.program_name}</div>
                        <div className="text-xs text-muted-foreground">{a.program_type}</div>
                      </TableCell>
                      <TableCell>{a.full_name}</TableCell>
                      <TableCell><a className="text-primary hover:underline" href={`mailto:${a.email}`}>{a.email}</a></TableCell>
                      <TableCell className="max-w-md whitespace-pre-line text-sm text-muted-foreground">{a.motivation}</TableCell>
                    </TableRow>
                  ))}
                  {filteredApps.length === 0 && (
                    <TableRow><TableCell colSpan={5} className="text-center text-muted-foreground">No applications found.</TableCell></TableRow>
                  )}
                </TableBody>
              </Table>
            </div>
          </TabsContent>
        </Tabs>
      </Section>
    </>
  );
};

export default Admin;