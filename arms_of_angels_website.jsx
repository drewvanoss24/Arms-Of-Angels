import React, { useMemo, useState } from "react";
import { motion } from "framer-motion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Check, PhoneCall, Calendar, Shield, ArrowRight, MapPin, Wheelchair, Clock, HeartHandshake } from "lucide-react";

/**
 * Arms of Angels — single-file professional website starter.
 * - Swap in the real logo when you have the file (SVG/PNG).
 * - Hook the request form to email/CRM later.
 */

const BRAND = {
  name: "Arms of Angels",
  tagline: "Non-Emergency Medical Transportation",
  location: "Green Bay, WI",
  phoneDisplay: "(920) 370-7599",
  phoneDial: "9203707599",
  primaryCta: "Request a Ride",
};

const SERVICES = [
  {
    icon: Wheelchair,
    title: "Wheelchair-accessible rides",
    desc: "Safe loading, securement, and patient-first support.",
  },
  {
    icon: Calendar,
    title: "Scheduled medical appointments",
    desc: "Dialysis, follow-ups, therapies, imaging, and more.",
  },
  {
    icon: Clock,
    title: "On-time pickups",
    desc: "Clear confirmation details so you’re not guessing.",
  },
  {
    icon: HeartHandshake,
    title: "Respectful, reliable service",
    desc: "We treat every rider like family — because it matters.",
  },
];

const TRUST_POINTS = ["Dialysis", "Medical appointments", "Hospital discharge", "Senior rides", "Long-distance trips", "Wheelchair transport"];

const FAQ = [
  {
    q: "What information do you need to schedule a ride?",
    a: "Pickup address, destination, appointment time, whether wheelchair access is needed, and a call-back number.",
  },
  {
    q: "Do you do round trips?",
    a: "Yes — we can schedule one-way or round-trip rides depending on your appointment needs.",
  },
  {
    q: "Is this emergency transportation?",
    a: "No. This is non-emergency medical transportation. If it’s an emergency, call 911.",
  },
];

function cn(...c) {
  return c.filter(Boolean).join(" ");
}

function Container({ children }) {
  return <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">{children}</div>;
}

function Pill({ icon: Icon, children }) {
  return (
    <span className="inline-flex items-center gap-2 rounded-full border bg-white/70 px-3 py-1 text-sm shadow-sm backdrop-blur">
      <Icon className="h-4 w-4" />
      {children}
    </span>
  );
}

function Stat({ label, value }) {
  return (
    <div className="rounded-2xl border bg-white/70 p-4 shadow-sm backdrop-blur">
      <div className="text-sm text-muted-foreground">{label}</div>
      <div className="mt-1 text-2xl font-semibold tracking-tight">{value}</div>
    </div>
  );
}

function Feature({ icon: Icon, title, desc }) {
  return (
    <Card className="rounded-2xl">
      <CardContent className="p-6">
        <div className="flex items-start gap-3">
          <div className="rounded-2xl border bg-white p-2 shadow-sm">
            <Icon className="h-5 w-5" />
          </div>
          <div>
            <div className="font-semibold">{title}</div>
            <div className="mt-1 text-sm text-muted-foreground">{desc}</div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}

function FaqItem({ q, a }) {
  const [open, setOpen] = useState(false);
  return (
    <button
      onClick={() => setOpen((v) => !v)}
      className="w-full rounded-2xl border bg-white/70 p-5 text-left shadow-sm backdrop-blur transition hover:bg-white"
    >
      <div className="flex items-center justify-between gap-4">
        <div className="font-medium">{q}</div>
        <div className={cn("text-sm text-muted-foreground", open && "text-black")}>{open ? "–" : "+"}</div>
      </div>
      {open && <div className="mt-3 text-sm text-muted-foreground">{a}</div>}
    </button>
  );
}

function LogoMark() {
  // Placeholder mark until you provide the real logo.
  return (
    <div className="grid h-9 w-9 place-items-center rounded-2xl border bg-white shadow-sm">
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 3c1.8 0 3.2 1.4 3.2 3.2 0 1.1-.5 2-1.3 2.6 2.4.7 4.4 2.8 4.4 5.6 0 3.5-3 6-6.3 6S5.7 18.9 5.7 15.4c0-2.8 2-4.9 4.4-5.6-.8-.6-1.3-1.5-1.3-2.6C8.8 4.4 10.2 3 12 3Z" stroke="currentColor" strokeWidth="1.7" />
        <path d="M4.2 12.2c1.4.2 2.8.7 4 1.5-1.6.2-3.1.8-4.2 1.8-.6-1.2-.7-2.3.2-3.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
        <path d="M19.8 12.2c-1.4.2-2.8.7-4 1.5 1.6.2 3.1.8 4.2 1.8.6-1.2.7-2.3-.2-3.3Z" stroke="currentColor" strokeWidth="1.7" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

export default function Website() {
  const [form, setForm] = useState({
    name: "",
    phone: "",
    pickup: "",
    destination: "",
    appointmentTime: "",
    wheelchair: "",
    notes: "",
  });
  const [sent, setSent] = useState(false);

  const mailto = useMemo(() => {
    const subject = encodeURIComponent(`Ride request — ${BRAND.name}`);
    const body = encodeURIComponent(
      `Name: ${form.name}\nPhone: ${form.phone}\nPickup: ${form.pickup}\nDestination: ${form.destination}\nAppointment time: ${form.appointmentTime}\nWheelchair needed: ${form.wheelchair}\n\nNotes:\n${form.notes}`
    );
    // If you have a real dispatch email, replace this.
    return `mailto:dispatch@armsofangelsinc.com?subject=${subject}&body=${body}`;
  }, [form]);

  return (
    <div className="min-h-screen bg-gradient-to-b from-zinc-50 to-white text-zinc-950">
      {/* Nav */}
      <div className="sticky top-0 z-50 border-b bg-white/75 backdrop-blur">
        <Container>
          <div className="flex h-16 items-center justify-between">
            <div className="flex items-center gap-2">
              <LogoMark />
              <div className="leading-tight">
                <div className="font-semibold tracking-tight">{BRAND.name}</div>
                <div className="text-xs text-muted-foreground">{BRAND.location}</div>
              </div>
            </div>

            <div className="hidden items-center gap-6 text-sm text-muted-foreground md:flex">
              <a className="hover:text-black" href="#services">Services</a>
              <a className="hover:text-black" href="#request">Request</a>
              <a className="hover:text-black" href="#faq">FAQ</a>
            </div>

            <div className="flex items-center gap-3">
              <Button variant="outline" className="rounded-xl" asChild>
                <a href={`tel:${BRAND.phoneDial}`} aria-label={`Call ${BRAND.phoneDisplay}`}>
                  <PhoneCall className="mr-2 h-4 w-4" /> {BRAND.phoneDisplay}
                </a>
              </Button>
              <Button className="hidden rounded-xl sm:inline-flex" asChild>
                <a href="#request">{BRAND.primaryCta}</a>
              </Button>
            </div>
          </div>
        </Container>
      </div>

      {/* Hero */}
      <Container>
        <div className="grid gap-10 py-16 lg:grid-cols-2 lg:items-center">
          <div>
            <motion.div initial={{ opacity: 0, y: 8 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.5 }}>
              <div className="flex flex-wrap gap-2">
                <Pill icon={MapPin}>{BRAND.location}</Pill>
                <Pill icon={Wheelchair}>Wheelchair accessible</Pill>
                <Pill icon={Shield}>Non-emergency only</Pill>
              </div>

              <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">
                {BRAND.tagline}
              </h1>
              <p className="mt-4 max-w-xl text-base text-muted-foreground sm:text-lg">
                Safe, dependable rides to medical appointments. Call us to schedule, confirm details, and get where you need to go — on time.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <Button className="rounded-xl" size="lg" asChild>
                  <a href={`tel:${BRAND.phoneDial}`}>
                    Call now: {BRAND.phoneDisplay} <ArrowRight className="ml-2 h-4 w-4" />
                  </a>
                </Button>
                <Button variant="outline" className="rounded-xl" size="lg" asChild>
                  <a href="#request">Request online</a>
                </Button>
              </div>

              <div className="mt-10 grid grid-cols-3 gap-3">
                <Stat label="Service area" value="Green Bay" />
                <Stat label="Accessibility" value="Wheelchair" />
                <Stat label="Support" value="Friendly" />
              </div>

              <div className="mt-8 flex flex-wrap gap-2">
                {TRUST_POINTS.map((t) => (
                  <Badge key={t} variant="secondary" className="rounded-full px-4">
                    {t}
                  </Badge>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Request card */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.05 }}
            className="relative"
          >
            <div className="absolute -inset-2 rounded-[28px] bg-gradient-to-r from-zinc-200 to-zinc-100 blur-xl" />
            <Card className="relative rounded-[28px] border bg-white shadow-lg" id="request">
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div className="text-sm font-medium">Request a ride</div>
                  <Badge variant="secondary" className="rounded-full">Fast response</Badge>
                </div>

                {sent ? (
                  <div className="mt-6 rounded-2xl border bg-zinc-50 p-5">
                    <div className="font-semibold">Request ready</div>
                    <div className="mt-1 text-sm text-muted-foreground">
                      Click below to send your request. If you prefer, just call <span className="font-medium text-black">{BRAND.phoneDisplay}</span>.
                    </div>
                    <div className="mt-4 flex flex-col gap-3 sm:flex-row">
                      <Button className="rounded-xl" asChild>
                        <a href={mailto}>Send request</a>
                      </Button>
                      <Button variant="outline" className="rounded-xl" onClick={() => setSent(false)}>
                        Edit
                      </Button>
                    </div>
                  </div>
                ) : (
                  <form
                    className="mt-6 grid gap-3"
                    onSubmit={(e) => {
                      e.preventDefault();
                      setSent(true);
                    }}
                  >
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input placeholder="Your name" value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
                      <Input placeholder="Call-back phone" value={form.phone} onChange={(e) => setForm({ ...form, phone: e.target.value })} />
                    </div>
                    <Input placeholder="Pickup address" value={form.pickup} onChange={(e) => setForm({ ...form, pickup: e.target.value })} />
                    <Input placeholder="Destination" value={form.destination} onChange={(e) => setForm({ ...form, destination: e.target.value })} />
                    <div className="grid gap-3 sm:grid-cols-2">
                      <Input
                        placeholder="Appointment date & time (e.g., Tue 9:30am)"
                        value={form.appointmentTime}
                        onChange={(e) => setForm({ ...form, appointmentTime: e.target.value })}
                      />
                      <Input
                        placeholder="Wheelchair needed? (Yes/No)"
                        value={form.wheelchair}
                        onChange={(e) => setForm({ ...form, wheelchair: e.target.value })}
                      />
                    </div>
                    <Textarea placeholder="Notes (mobility needs, wait time, return trip, etc.)" value={form.notes} onChange={(e) => setForm({ ...form, notes: e.target.value })} />

                    <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
                      <div className="text-xs text-muted-foreground">
                        Non-emergency medical transportation only. In an emergency, call 911.
                      </div>
                      <Button className="rounded-xl" type="submit">
                        Continue
                      </Button>
                    </div>
                  </form>
                )}
              </CardContent>
            </Card>

            <div className="mt-4 text-center text-xs text-muted-foreground">
              Prefer to talk? Call <a className="font-medium text-black underline" href={`tel:${BRAND.phoneDial}`}>{BRAND.phoneDisplay}</a>
            </div>
          </motion.div>
        </div>

        {/* Services */}
        <div id="services" className="py-6">
          <div className="flex items-end justify-between gap-4">
            <div>
              <div className="text-sm text-muted-foreground">What we do</div>
              <div className="mt-1 text-2xl font-semibold tracking-tight">Professional, patient-first transportation</div>
            </div>
          </div>
          <div className="mt-6 grid gap-4 md:grid-cols-2">
            {SERVICES.map((f) => (
              <Feature key={f.title} icon={f.icon} title={f.title} desc={f.desc} />
            ))}
          </div>
        </div>

        {/* FAQ */}
        <div id="faq" className="py-12">
          <div className="text-sm text-muted-foreground">FAQ</div>
          <div className="mt-1 text-2xl font-semibold tracking-tight">Quick answers</div>
          <div className="mt-6 grid gap-3">
            {FAQ.map((f) => (
              <FaqItem key={f.q} q={f.q} a={f.a} />
            ))}
          </div>
        </div>

        {/* Footer */}
        <div className="border-t py-10">
          <div className="flex flex-col gap-6 sm:flex-row sm:items-center sm:justify-between">
            <div className="flex items-center gap-3">
              <LogoMark />
              <div>
                <div className="font-semibold">{BRAND.name}</div>
                <div className="text-sm text-muted-foreground">{BRAND.location}</div>
              </div>
            </div>
            <div className="flex flex-col gap-2 text-sm">
              <a className="inline-flex items-center gap-2" href={`tel:${BRAND.phoneDial}`}>
                <PhoneCall className="h-4 w-4" /> {BRAND.phoneDisplay}
              </a>
              <div className="text-xs text-muted-foreground">Non-emergency medical transportation only. In an emergency, call 911.</div>
            </div>
          </div>
        </div>
      </Container>
    </div>
  );
}
