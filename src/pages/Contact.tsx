import { useState } from "react";
import { Link, useSearchParams } from "react-router-dom";
import { ArrowRight, Mail, Phone, MapPin } from "lucide-react";
import { toast } from "sonner";
import { Reveal } from "@/components/site/Reveal";
import { FloatingBlobs, defaultBlobScatter } from "@/components/site/FloatingBlobs";
import { contact, mailtoUrl, phoneUrl } from "@/data/contact";

const budgets = [
  "Founding Client Website — CA$349",
  "Essential Website — CA$389",
  "Lead Generation Website — CA$589",
  "Smart Website — CA$989",
  "Not sure yet",
];

export default function Contact() {
  const [sent, setSent] = useState(false);
  const [params] = useSearchParams();
  const plan = params.get("plan");
  const pkg = params.get("package");
  const defaultBudget = budgets.find((b) => pkg && b.startsWith(pkg)) ?? budgets[3];

  const onSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = String(data.get("name") ?? "");
    const email = String(data.get("email") ?? "");
    const business = String(data.get("business") ?? "");
    const budget = String(data.get("budget") ?? "");
    const message = String(data.get("message") ?? "");

    const body = encodeURIComponent(
      `Name: ${name}\nEmail: ${email}\nBusiness: ${business}\nPackage: ${budget}\n\n${message}`,
    );
    window.location.href = `${mailtoUrl}?subject=${encodeURIComponent(
      `New project enquiry — ${business || name}`,
    )}&body=${body}`;
    setSent(true);
    toast("Opening your email app with your enquiry. Nothing is sent until you send that email.");
  };

  return (
    <>
      <section className="relative overflow-hidden border-b border-white/[0.08] bg-grain">
        <div className="absolute inset-0" style={{ background: "var(--gradient-glow)" }} aria-hidden />
        <FloatingBlobs positions={defaultBlobScatter} />
        <div className="relative mx-auto max-w-7xl px-6 pt-44 pb-20 lg:px-10 lg:pt-52 lg:pb-28">
          <Reveal>
            <p className="text-xs uppercase tracking-[0.35em] text-[var(--gold)]">Contact</p>
          </Reveal>
          <Reveal delay={100}>
            <h1 className="mt-6 max-w-4xl text-[clamp(2.6rem,7vw,5.2rem)] leading-[0.98] font-semibold">
              Let's start with <span className="text-gold-gradient">a conversation.</span>
            </h1>
          </Reveal>
          <Reveal delay={200}>
            <p className="mt-8 max-w-xl text-lg text-muted-foreground">
              Tell us about the business and the goal, and choose the package that fits. We'll reply to
              understand your requirements and talk through the next steps, including a limited, private
              first preview.
            </p>
          </Reveal>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-20 lg:px-10 lg:py-28">
        <div className="grid gap-16 lg:grid-cols-12">
          <Reveal className="lg:col-span-7">
            <form onSubmit={onSubmit} className="space-y-6">
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Your name" name="name" required />
                <Field label="Email" name="email" type="email" required />
              </div>
              <div className="grid gap-6 sm:grid-cols-2">
                <Field label="Business name" name="business" />
                <div>
                  <label htmlFor="budget" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                    Package
                  </label>
                  <select
                    id="budget"
                    name="budget"
                    defaultValue={defaultBudget}
                    className="mt-3 w-full rounded-lg border border-white/[0.1] bg-[color-mix(in_oklab,#ffffff_4%,transparent)] px-4 py-3.5 text-sm outline-none backdrop-blur-sm transition-colors focus:border-[var(--gold)]"
                  >
                    {budgets.map((b) => (
                      <option key={b} value={b}>
                        {b}
                      </option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="message" className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
                  Project details
                </label>
                <textarea
                  id="message"
                  name="message"
                  rows={6}
                  required
                  defaultValue={plan ? `I'd like to enquire about ${plan}.` : undefined}
                  placeholder="What does your business do, and what should the website achieve?"
                  className="mt-3 w-full resize-none rounded-lg border border-white/[0.1] bg-[color-mix(in_oklab,#ffffff_4%,transparent)] px-4 py-3.5 text-sm outline-none backdrop-blur-sm transition-colors placeholder:text-muted-foreground/60 focus:border-[var(--gold)]"
                />
              </div>
              <button
                type="submit"
                className="inline-flex items-center gap-2 rounded-full border border-[var(--gold)]/50 bg-[color-mix(in_oklab,var(--gold)_10%,transparent)] px-8 py-4 text-sm font-medium text-[var(--champagne)] backdrop-blur-md transition-all duration-300 hover:border-[var(--gold)] hover:bg-[color-mix(in_oklab,var(--gold)_18%,transparent)] hover:text-[var(--gold-hover)]"
              >
                Send Enquiry <ArrowRight size={16} />
              </button>
              <p className="text-xs leading-relaxed text-muted-foreground">
                We use your name, email address and message to respond to your enquiry. Sending opens a
                pre-filled email in your email app; nothing is sent until you send it. See our{" "}
                <Link to="/privacy" className="lux-link text-[var(--champagne)]">
                  Privacy Policy
                </Link>
                .
              </p>
              {sent && (
                <p className="text-sm text-muted-foreground">
                  If your email client didn't open, write to{" "}
                  <a href={mailtoUrl} className="text-[var(--gold)]">
                    {contact.email}
                  </a>
                  .
                </p>
              )}
            </form>
          </Reveal>

          <Reveal delay={120} className="lg:col-span-5">
            <div className="glass-frame glass-edge rounded-2xl p-10">
              <h2 className="text-xs uppercase tracking-[0.25em] text-[var(--gold)]">Direct lines</h2>
              <ul className="mt-8 space-y-7 text-sm">
                <li className="flex gap-4">
                  <Mail size={18} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                  <a href={mailtoUrl} className="lux-link">
                    {contact.email}
                  </a>
                </li>
                <li className="flex gap-4">
                  <Phone size={18} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                  <a
                    href={phoneUrl}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="lux-link"
                  >
                    +1 778 300 9412
                  </a>
                </li>
                <li className="flex gap-4 text-muted-foreground">
                  <MapPin size={18} className="mt-0.5 shrink-0 text-[var(--gold)]" />
                  Pune, India — working with clients in the US, Canada and worldwide.
                </li>
              </ul>
              <div className="gold-rule my-9" />
              <p className="text-sm leading-relaxed text-muted-foreground">
                Not sure which package fits? Send a message and we'll help you choose. Hosting platform charges are included in the package price, and you can own your domain or have us manage it for an additional cost.
              </p>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  );
}

function Field({
  label,
  name,
  type = "text",
  required,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
}) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-[0.2em] text-muted-foreground">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        className="mt-3 w-full rounded-lg border border-white/[0.1] bg-[color-mix(in_oklab,#ffffff_4%,transparent)] px-4 py-3.5 text-sm outline-none backdrop-blur-sm transition-colors focus:border-[var(--gold)]"
      />
    </div>
  );
}
