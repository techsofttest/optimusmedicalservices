import Image from "next/image";
import { Mail, MapPin, Phone } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function ContactSection() {
  return (
    <>
      <section className="bg-optimus-paper py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:items-stretch lg:px-14">
          <div className="flex flex-col justify-between rounded-3xl bg-optimus-blue p-8 text-white sm:p-10 lg:col-span-6">
            <div>
              <p className="section-kicker mb-2 !text-white/80">
                Contact details
              </p>
              <h2 className="font-display text-2xl font-semibold text-white sm:text-3xl">
                Reach our team directly
              </h2>
              <p className="mt-3 text-sm leading-6 text-white/80">
                Available 24/7 for health insurance claims investigation and
                verification enquiries across India.
              </p>

              <div className="mt-8 space-y-6">
                <div className="flex items-start gap-4">
                  <MapPin className="mt-1 shrink-0 text-white" size={20} />
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Office Address
                    </h3>
                    <p className="mt-1 text-sm leading-6 text-white/80">
                      X7GX+487, Jawahar Nagar, Kadavanthra, Kochi, Ernakulam,
                      Kerala 682020
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Phone className="mt-1 shrink-0 text-white" size={20} />
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Phone
                    </h3>
                    <a
                      href="tel:07559904333"
                      className="mt-1 block text-sm !text-white/80 transition hover:!text-white"
                    >
                      075599 04333 (Available 24/7)
                    </a>
                  </div>
                </div>

                <div className="flex items-start gap-4">
                  <Mail className="mt-1 shrink-0 text-white" size={20} />
                  <div>
                    <h3 className="font-display text-base font-semibold text-white">
                      Enquiries
                    </h3>
                    <p className="mt-1 text-sm text-white/80">
                      info@optimusmedicalservices.com
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-6">
            <Image
              src="/contact/contact-office.jpg"
              alt="Optimus Medical Services Kochi office"
              fill
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>
        </div>
      </section>

      <section className="bg-white py-20 sm:py-28">
        <div className="mx-auto grid max-w-7xl gap-8 px-6 sm:px-10 lg:grid-cols-12 lg:items-stretch lg:px-14">
          <div className="relative min-h-[320px] overflow-hidden rounded-3xl lg:col-span-5">
            <Image
              src="/contact/contact-team.jpg"
              alt="Connect with Optimus investigation team"
              fill
              sizes="(max-width: 1024px) 100vw, 42vw"
              className="object-cover"
            />
          </div>

          <form className="rounded-3xl border border-optimus-ink/10 bg-optimus-paper p-8 sm:p-10 lg:col-span-7">
            <h3 className="font-display text-2xl font-semibold text-optimus-ink">
              Send us a message
            </h3>
            <div className="mt-6 grid gap-5 sm:grid-cols-2">
              <div className="relative">
                <input
                  id="contact-name"
                  type="text"
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue"
                />
                <label
                  htmlFor="contact-name"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Your Name
                </label>
              </div>

              <div className="relative">
                <input
                  id="contact-email"
                  type="email"
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue"
                />
                <label
                  htmlFor="contact-email"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Work Email
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <input
                  id="contact-phone"
                  type="tel"
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue"
                />
                <label
                  htmlFor="contact-phone"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Phone Number
                </label>
              </div>

              <div className="relative sm:col-span-2">
                <textarea
                  id="contact-message"
                  rows={4}
                  placeholder=" "
                  className="peer w-full rounded-xl border border-optimus-ink/15 bg-white px-4 py-3 text-sm text-optimus-ink outline-none transition focus:border-optimus-blue"
                />
                <label
                  htmlFor="contact-message"
                  className="pointer-events-none absolute left-3 top-3 bg-white px-1 text-sm text-optimus-muted transition-all duration-200 peer-focus:-top-2.5 peer-focus:text-xs peer-focus:font-semibold peer-focus:text-optimus-blue peer-[:not(:placeholder-shown)]:-top-2.5 peer-[:not(:placeholder-shown)]:text-xs"
                >
                  Tell us about your verification requirements...
                </label>
              </div>
            </div>
            <div className="mt-6">
              <Button type="submit" variant="secondary" size="md">
                Submit enquiry
              </Button>
            </div>
          </form>
        </div>
      </section>
    </>
  );
}
