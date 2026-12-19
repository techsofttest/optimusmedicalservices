import { PhoneCall } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ServiceStickyCard({ title }: { title: string }) {
  return (
    <aside className="lg:col-span-4">
      <div className="rounded-3xl bg-optimus-navy p-8 text-white lg:sticky lg:top-28">
        <h3 className="font-display text-2xl font-semibold text-white">
          Request {title}
        </h3>
        <p className="mt-3 text-sm leading-6 text-white/75">
          Speak directly with our medical investigation desk for fast,
          compliant claim verification across 16+ states.
        </p>

        <div className="mt-6 space-y-3 border-t border-white/15 pt-6 text-sm">
          <div className="flex justify-between text-white/80">
            <span>Medical Panel</span>
            <span className="font-semibold text-white">30–35 Doctors</span>
          </div>
          <div className="flex justify-between text-white/80">
            <span>Field Network</span>
            <span className="font-semibold text-white">150–200 Investigators</span>
          </div>
          <div className="flex justify-between text-white/80">
            <span>Availability</span>
            <span className="font-semibold text-optimus-green">24/7 Support</span>
          </div>
        </div>

        <div className="mt-7 space-y-3">
          <Button href="/contact" variant="primary" size="md" className="w-full">
            Request verification
          </Button>
          <a
            href="tel:07559904333"
            className="flex items-center justify-center gap-2.5 rounded-xl border border-white/25 px-4 py-2.5 text-sm font-semibold !text-white transition hover:bg-white/10"
          >
            <PhoneCall size={16} />
            075599 04333
          </a>
        </div>
      </div>
    </aside>
  );
}
