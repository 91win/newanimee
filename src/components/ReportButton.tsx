import { useState } from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription, DialogTrigger, DialogFooter } from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";

type Props = {
  url: string;
  title: string;
};

export const ReportButton = ({ url, title }: Props) => {
  const [open, setOpen] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);
  const { toast } = useToast();

  const SERVICE_ID = (import.meta.env.VITE_EMAILJS_SERVICE_ID as string) || "service_kq5i1tb";
  const TEMPLATE_ID = (import.meta.env.VITE_EMAILJS_TEMPLATE_ID as string) || "template_xmq3l8p";
  const PUBLIC_KEY = (import.meta.env.VITE_EMAILJS_PUBLIC_KEY as string) || "y7_NNi0mZ5SMrJBzk";

  const handleSubmit = async () => {
    if (!name.trim() || !email.trim() || !message.trim()) {
      toast({ title: "Missing fields", description: "Please fill in name, email, and message." });
      return;
    }
    if (message.length > 1000) {
      toast({ title: "Message too long", description: "Please keep the message under 1000 characters." });
      return;
    }
    // proceed with defaults if env not present
    setSending(true);
    try {
      const templateParams = {
        name,
        email,
        url,
        message: `${title}\n\n${message}`,
        date: new Date().toLocaleString(),
      };
      const res = await fetch("https://api.emailjs.com/api/v1.0/email/send", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          service_id: SERVICE_ID,
          template_id: TEMPLATE_ID,
          user_id: PUBLIC_KEY,
          template_params: templateParams,
        }),
      });
      if (!res.ok) {
        const txt = await res.text();
        throw new Error(txt || "Failed to send");
      }
      toast({ title: "Report sent", description: "Thank you for the report." });
      setName("");
      setEmail("");
      setMessage("");
      setOpen(false);
    } catch (e) {
      toast({ title: "Send failed", description: "Please try again later or check your connection." });
    } finally {
      setSending(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="glass-dark">Report Issue</Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Report Issue</DialogTitle>
          <DialogDescription>Please describe the issue you encountered.</DialogDescription>
        </DialogHeader>
        <div className="space-y-4">
          <div>
            <label className="text-sm font-medium">Name</label>
            <Input value={name} onChange={(e) => setName(e.target.value)} placeholder="Your name" />
          </div>
          <div>
            <label className="text-sm font-medium">Email</label>
            <Input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@example.com" />
          </div>
          <div>
            <label className="text-sm font-medium">URL</label>
            <Input value={url} readOnly />
          </div>
          <div>
            <label className="text-sm font-medium">Message</label>
            <Textarea value={message} onChange={(e) => setMessage(e.target.value)} maxLength={1000} placeholder="Describe the problem (max 1000 chars)" />
          </div>
        </div>
        <DialogFooter>
          <Button onClick={handleSubmit} disabled={sending}>{sending ? "Sending..." : "Submit"}</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};