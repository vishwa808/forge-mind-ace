import { useState } from "react";
import { z } from "zod";
import { motion } from "framer-motion";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { Button as SpinnerButton } from "@/components/Button";
import { toast } from "sonner";
import { apiPost, ApiError, isOffline } from "@/lib/api";

const schema = z.object({
  full_name: z.string().trim().min(1, "Full name is required").max(200),
  email: z.string().trim().email("Valid email required").max(320),
  phone: z.string().trim().max(40).optional().or(z.literal("")),
  education: z.string().trim().max(500).optional().or(z.literal("")),
  experience: z.string().trim().max(2000).optional().or(z.literal("")),
  motivation: z.string().trim().min(10, "Tell us a bit more (min 10 chars)").max(5000),
  // Honeypot field — must be empty string for valid submission.
  // The hidden <input> sends it as "" by default; bots fill it in.
  website: z.string().optional(),
});

type FormState = z.infer<typeof schema>;

interface ApplyDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  programType: string;
  programName: string;
}

export const ApplyDialog = ({ open, onOpenChange, programType, programName }: ApplyDialogProps) => {
  const [form, setForm] = useState<FormState & { website?: string }>({
    full_name: "", email: "", phone: "", education: "", experience: "", motivation: "", website: "",
  });
  const [submitting, setSubmitting] = useState(false);

  const update = <K extends keyof (FormState & { website?: string })>(k: K, v: (FormState & { website?: string })[K]) => setForm((f) => ({ ...f, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const parsed = schema.safeParse(form);
    if (!parsed.success) { toast.error(parsed.error.issues[0]?.message ?? "Check the form"); return; }
    setSubmitting(true);
    try {
      await apiPost("/api/apply", {
        program_type: programType,
        program_name: programName,
        full_name: parsed.data.full_name,
        email: parsed.data.email,
        phone: parsed.data.phone || null,
        education: parsed.data.education || null,
        experience: parsed.data.experience || null,
        motivation: parsed.data.motivation,
        website: parsed.data.website || "",
      });
      toast.success("Thank you! Your application has been submitted successfully. Our team will review your details and contact you if required.");
      setForm({ full_name: "", email: "", phone: "", education: "", experience: "", motivation: "", website: "" });
      onOpenChange(false);
    } catch (error) {
      if (error instanceof ApiError) {
        if (error.isNetworkError) {
          toast.error("Network error. Please check your connection and try again.");
        } else if (error.isTimeout) {
          toast.error("Request timed out. Please try again.");
        } else if (error.status === 400) {
          toast.error("Could not submit. Please check the form and try again.");
        } else {
          toast.error("Could not submit. Please try again.");
        }
      } else {
        toast.error("Could not submit. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Apply: {programName}</DialogTitle>
          <DialogDescription>
            Tell us about yourself. Required fields are marked with an asterisk.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSubmit} className="space-y-4">
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="full_name">Full name *</Label>
              <Input id="full_name" value={form.full_name} onChange={(e) => update("full_name", e.target.value)} maxLength={200} required />
            </div>
            <div>
              <Label htmlFor="email">Email *</Label>
              <Input id="email" type="email" value={form.email} onChange={(e) => update("email", e.target.value)} maxLength={320} required />
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="phone">Phone</Label>
              <Input id="phone" value={form.phone} onChange={(e) => update("phone", e.target.value)} maxLength={40} />
            </div>
            <div>
              <Label htmlFor="education">Education</Label>
              <Input id="education" placeholder="e.g. B.Tech CSE, 3rd year" value={form.education} onChange={(e) => update("education", e.target.value)} maxLength={500} />
            </div>
          </div>
          <div>
            <Label htmlFor="experience">Experience / Projects</Label>
            <Textarea id="experience" rows={3} value={form.experience} onChange={(e) => update("experience", e.target.value)} maxLength={2000} />
          </div>
          <div>
            <Label htmlFor="motivation">Why this program? *</Label>
            <Textarea id="motivation" rows={4} value={form.motivation} onChange={(e) => update("motivation", e.target.value)} maxLength={5000} required />
          </div>

          {/* Honeypot field - hidden from users, filled by bots */}
          <input
            type="text"
            name="website"
            className="hidden"
            tabIndex={-1}
            aria-hidden="true"
            autoComplete="off"
            placeholder="Leave this field empty"
            value={form.website}
            onChange={(e) => update("website", e.target.value)}
          />

          <DialogFooter>
            <Button type="button" variant="ghost" onClick={() => onOpenChange(false)}>Cancel</Button>
            <SpinnerButton type="submit" disabled={submitting || isOffline()} loading={submitting} className="bg-primary text-primary-foreground hover:bg-primary/90">
              Submit application
            </SpinnerButton>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
};