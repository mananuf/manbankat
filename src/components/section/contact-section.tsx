import Link from "next/link";
import { NetworkGraph } from "@/components/network-graph";
import { DATA } from "@/data/resume";
import { ArrowUpRight, FileText, Mail } from "lucide-react";

export default function ContactSection() {
  return (
    <div className="border rounded-xl p-10 relative overflow-hidden">
      <div className="absolute -top-px left-1/2 -translate-x-1/2 border bg-primary z-10 rounded-b-xl px-4 py-1">
        <span className="text-background text-sm font-medium">Contact</span>
      </div>
      <NetworkGraph
        className="absolute inset-0 h-full w-full"
        density={0.00012}
        linkDistance={90}
        style={{
          maskImage: "radial-gradient(ellipse at center, transparent 25%, black 80%)",
          WebkitMaskImage: "radial-gradient(ellipse at center, transparent 25%, black 80%)",
        }}
      />
      <div className="relative flex flex-col items-center gap-5 text-center pt-4">
        <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl">Let&apos;s build something</h2>
        <p className="mx-auto max-w-lg text-muted-foreground text-balance">
          Open to backend, protocol and ML-engineering roles, research collaborations and
          postgraduate opportunities in AI. The fastest way to reach me is email.
        </p>
        <div className="flex flex-wrap justify-center gap-2">
          <Link
            href={`mailto:${DATA.contact.email}`}
            className="inline-flex items-center gap-2 rounded-xl bg-primary px-4 h-10 text-sm font-medium text-primary-foreground hover:opacity-90 transition-opacity"
          >
            <Mail className="size-4" /> {DATA.contact.email}
          </Link>
          <Link
            href="/cv"
            className="inline-flex items-center gap-2 rounded-xl border bg-background px-4 h-10 text-sm font-medium hover:bg-muted transition-colors"
          >
            <FileText className="size-4" /> View CV
          </Link>
          <Link
            href={DATA.contact.social.LinkedIn.url}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1 rounded-xl border bg-background px-4 h-10 text-sm font-medium hover:bg-muted transition-colors"
          >
            LinkedIn <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      </div>
    </div>
  );
}
