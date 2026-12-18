"use client";

import Image from "next/image";
import { useEffect, useRef, useState, type FormEvent, type ReactNode } from "react";

declare global {
  interface Window {
    fbq?: (command: "init" | "track", ...args: unknown[]) => void;
  }
}

/* ============================================================
   ✏️ এখানের ভ্যালুগুলো আপনার আসল তথ্য দিয়ে বদলে নিন
   ============================================================ */
const CONFIG = {
  productName: "Combolite",
  phoneDisplay: "01726564637", // ডেমো নাম্বার
  phoneTel: "+8801726564637",
  whatsappLink:
    "https://wa.me/8801950186930?text=" +
    encodeURIComponent("আসসালামু আলাইকুম, Combolite সম্পর্কে জানতে চাই।"), // ডেমো লিংক
  price: 1499,
  oldPrice: 1999,
  deliveryCharge: { inside: 60, outside: 100 }, // ঢাকার ভেতরে / বাইরে
  deliveryNote: "ঢাকার ভেতরে ১-২ দিন, ঢাকার বাইরে ২-৪ দিন",
};

const formspreeUrl = process.env.NEXT_PUBLIC_FORMSPREE_URL?.trim();

const bn = (n: number) =>
  n.toLocaleString("bn-BD", { useGrouping: true });

/* ---------- ছোট আইকন ---------- */
const Icon = ({ children }: { children: ReactNode }) => (
  <svg
    viewBox="0 0 24 24"
    className="h-6 w-6"
    fill="none"
    stroke="currentColor"
    strokeWidth="1.8"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    {children}
  </svg>
);

const PhoneIcon = () => (
  <Icon>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.8.7a2 2 0 0 1 1.7 2z" />
  </Icon>
);

const WhatsAppIcon = () => (
  <svg viewBox="0 0 24 24" className="h-6 w-6" fill="currentColor" aria-hidden="true">
    <path d="M20.5 3.5A11.8 11.8 0 0 0 12 0C5.4 0 .1 5.3.1 11.9c0 2.1.6 4.1 1.6 5.9L0 24l6.3-1.7a11.9 11.9 0 0 0 5.7 1.5c6.6 0 11.9-5.3 11.9-11.9 0-3.2-1.2-6.2-3.4-8.4zM12 21.8c-1.8 0-3.5-.5-5-1.4l-.4-.2-3.7 1 1-3.6-.2-.4a9.9 9.9 0 0 1-1.5-5.3C2.2 6.4 6.6 2 12 2c2.6 0 5.1 1 7 2.9a9.800 9.800 0 0 1 2.900 7C21.900 17.400 17.500 21.800 12 21.800zm5.400-7.400c-.3-.1-1.800-.9-2-1s-.5-.1-.7.1-.8 1-1 1.200-.4.2-.7.1a8.100 8.100 0 0 1-4-3.500c-.3-.5.3-.5.900-1.600.1-.2 0-.4 0-.5l-.9-2.200c-.2-.6-.5-.5-.7-.5h-.6a1.200 1.200 0 0 0-.9.4 3.700 3.700 0 0 0-1.100 2.700c0 1.600 1.200 3.200 1.300 3.400s2.300 3.500 5.600 4.900c2 .9 2.800.9 3.800.8.600-.1 1.800-.7 2.100-1.500.3-.7.3-1.300.2-1.500s-.3-.2-.6-.4z" />
  </svg>
);

const CheckIcon = () => (
  <svg viewBox="0 0 24 24" className="h-5 w-5 shrink-0" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/* ---------- কনটেন্ট ---------- */
const features = [
  {
    title: "মশা-মাছি মারার ব্যাট",
    body: "রিচার্জেবল ব্যাট, গ্রিডে ছোঁয়া মাত্র মশা শেষ। ভেতরে সেফটি জালি থাকায় হাত লাগার ভয় নেই।",
    icon: (
      <Icon>
        <path d="M13 2 4 14h7l-1 8 9-12h-7z" />
      </Icon>
    ),
  },
  {
    title: "অটো সেন্সর লাইট",
    body: "অন্ধকারে কেউ নড়াচড়া করলেই আলো জ্বলে ওঠে। রাতে বাথরুম বা রান্নাঘরে যেতে আর সুইচ খুঁজতে হবে না।",
    icon: (
      <Icon>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
      </Icon>
    ),
  },
  {
    title: "রিমোট কন্ট্রোল হোল্ডার",
    body: "টিভি, এসি বা ফ্যানের রিমোট রাখার জায়গা। আর হারিয়ে যাবে না, সোফা বা বালিশের নিচে খুঁজতেও হবে না।",
    icon: (
      <Icon>
        <rect x="8" y="2" width="8" height="20" rx="3" />
        <circle cx="12" cy="7" r="1" />
        <path d="M10 12h4M10 16h4" />
      </Icon>
    ),
  },
];

const inBox = [
  "১টি মশা মারার রিচার্জেবল ব্যাট",
  "ব্যাট দাঁড় করানোর ১টি স্ট্যান্ড",
  "১টি চার্জিং কেবল",
  "১টি অটো সেন্সর লাইট",
  "১টি রিমোট কন্ট্রোল হোল্ডার ও সাথে ১টি রিমোট",
  "১টি লাইট ফ্রি",
];

type Pkg = {
  id: string;
  name: string;
  price: number;
  oldPrice?: number;
  badge?: string;
  image?: string; // public ফোল্ডারের ছবি
  items: string[];
};

const PACKAGES: Pkg[] = [
  {
    id: "combo",
    name: "মেইন কম্বো প্যাকেজ",
    price: CONFIG.price,
    oldPrice: CONFIG.oldPrice,
    badge: "সবচেয়ে সাশ্রয়ী",
    items: inBox,
  },
  {
    id: "lights",
    name: "৩টি সেন্সর লাইট প্যাকেজ",
    price: 999,
    image: "/sensor-light-3.jpeg",
    items: ["৩টি অটো সেন্সর লাইট"],
  },
  {
    id: "remote",
    name: "২টি রিমোট হোল্ডার প্যাকেজ",
    price: 890,
    image: "/remote-holder-2.jpeg",
    items: ["২টি রিমোট কন্ট্রোল হোল্ডার", "২টি লাইট ফ্রি"],
  },
];

const faqs = [
  {
    q: "অর্ডার করলে কি আগে টাকা দিতে হবে?",
    a: "না। পণ্য হাতে পেয়ে দেখে নিয়ে ডেলিভারি ম্যানকে টাকা দিবেন (ক্যাশ অন ডেলিভারি)।",
  },
  {
    q: "ব্যাটারি কতক্ষণ চলে?",
    a: "একবার ফুল চার্জে ব্যাট ও লাইট সাধারণ ব্যবহারে কয়েক দিন চলে। চার্জ দিতে সাধারণ মোবাইল চার্জারই যথেষ্ট।",
  },
  {
    q: "বাচ্চা থাকলে কি ব্যবহার করা নিরাপদ?",
    a: "ব্যাটের গ্রিডের ওপর সেফটি জালি আছে, তবুও ব্যবহারের সময় ও চার্জে থাকা অবস্থায় বাচ্চাদের নাগালের বাইরে রাখুন।",
  },
  {
    q: "পণ্যে সমস্যা থাকলে কী হবে?",
    a: "ডেলিভারির সময় বক্স খুলে চেক করে নিতে পারবেন। পরে কোনো সমস্যা হলে কল বা হোয়াটসঅ্যাপে জানান, আমরা সমাধান করব।",
  },
];

/* ---------- মূল কম্পোনেন্ট ---------- */
type Status = "idle" | "sending" | "success" | "error";

export default function Combolite() {
  const [status, setStatus] = useState<Status>("idle");
  const [pkgId, setPkgId] = useState("combo");
  const [area, setArea] = useState<"inside" | "outside">("inside");
  const [errors, setErrors] = useState<{ name?: string; phone?: string; address?: string }>({});

  /* ✅ নতুন: ViewContent ও InitiateCheckout যেন একবারের বেশি না যায় */
  const viewContentFired = useRef(false);
  const checkoutFired = useRef(false);

  /* ✅ নতুন: পেজ খুললে ViewContent (Pixel দেরিতে লোড হলে কয়েকবার চেষ্টা করবে) */
  useEffect(() => {
    let timer: number | undefined;

    if (!viewContentFired.current) {
      const send = () => {
        if (typeof window.fbq !== "function") return false;
        window.fbq("track", "ViewContent", {
          value: CONFIG.price,
          currency: "BDT",
          content_name: PACKAGES[0].name,
          content_ids: [PACKAGES[0].id],
          content_type: "product",
        });
        viewContentFired.current = true;
        return true;
      };

      if (!send()) {
        let tries = 0;
        timer = window.setInterval(() => {
          tries += 1;
          if (send() || tries >= 20) window.clearInterval(timer);
        }, 300);
      }
    }

    return () => {
      if (timer !== undefined) window.clearInterval(timer);
    };
  }, []);

  const delivery = CONFIG.deliveryCharge[area];
  const pkg = PACKAGES.find((p) => p.id === pkgId) ?? PACKAGES[0];
  const total = pkg.price + delivery;
  const discount = Math.round(((CONFIG.oldPrice - CONFIG.price) / CONFIG.oldPrice) * 100);

  /* ✅ বদলানো: একই ভিজিটে একবারই যাবে (বাটনে ক্লিক বা ফর্মে ঢোকা, যেটা আগে হয়) */
  const trackInitiateCheckout = (selectedPkg: Pkg) => {
    if (checkoutFired.current || typeof window.fbq !== "function") return;
    checkoutFired.current = true;
    window.fbq("track", "InitiateCheckout", {
      value: selectedPkg.price,
      currency: "BDT",
      content_name: selectedPkg.name,
      content_ids: [selectedPkg.id],
      content_type: "product",
      num_items: 1,
    });
  };

  const trackContact = (method: "phone" | "whatsapp") => {
    window.fbq?.("track", "Contact", {
      content_name: method,
    });
  };

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);

    const name = String(data.get("name") || "").trim();
    // বাংলা ডিজিট ইংরেজিতে রূপান্তর
    const phone = String(data.get("phone") || "")
      .replace(/[০-৯]/g, (d) => String("০১২৩৪৫৬৭৮৯".indexOf(d)))
      .replace(/[\s-]/g, "")
      .replace(/^\+?88/, "");
    const address = String(data.get("address") || "").trim();

    const next: typeof errors = {};
    if (name.length < 2) next.name = "আপনার নাম লিখুন";
    if (!/^01[3-9]\d{8}$/.test(phone)) next.phone = "সঠিক ১১ ডিজিটের মোবাইল নাম্বার দিন (যেমন 017XXXXXXXX)";
    if (address.length < 10) next.address = "বাড়ি/রাস্তা, এলাকা ও জেলাসহ পূর্ণ ঠিকানা লিখুন";
    setErrors(next);
    if (Object.keys(next).length) return;

    setStatus("sending");
    try {
      if (!formspreeUrl) {
        throw new Error("NEXT_PUBLIC_FORMSPREE_URL is not configured");
      }

      const res = await fetch(formspreeUrl, {
        method: "POST",
        headers: { Accept: "application/json", "Content-Type": "application/json" },
        body: JSON.stringify({
          _subject: `নতুন অর্ডার: ${pkg.name} - ${name}`,
          product: CONFIG.productName,
          package: pkg.name,
          package_items: pkg.items.join(", "),
          package_price: `${pkg.price} টাকা`,
          delivery_area: area === "inside" ? "ঢাকার ভেতরে" : "ঢাকার বাইরে",
          delivery_charge: `${delivery} টাকা`,
          total_amount: `${total} টাকা`,
          name,
          phone,
          address,
          note: String(data.get("note") || "").trim() || "—",
        }),
      });
      if (!res.ok) throw new Error("failed");
      form.reset();
      setArea("inside");
      setPkgId("combo");
      setStatus("success");
      // ROAS-এর জন্য: অর্ডারের মোট মূল্য (value) ও মুদ্রা (currency) পাঠানো হচ্ছে
      window.fbq?.("track", "Purchase", {
        value: total,
        currency: "BDT",
        content_name: pkg.name,
        content_ids: [pkg.id],
        content_type: "product",
        num_items: 1,
      });
    } catch (error) {
      console.error("Failed to submit order:", error);
      setStatus("error");
    }
  }

  const inputBase =
    "w-full rounded-xl border bg-white px-4 py-3 text-base text-slate-900 placeholder:text-slate-400 outline-none transition focus:border-cyan-500 focus:ring-4 focus:ring-cyan-200";

  return (
    <div className="combolite min-h-screen bg-[#fbf8f1] text-slate-900 antialiased">
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Hind+Siliguri:wght@400;500;600;700&display=swap');
        .combolite { font-family: 'Hind Siliguri', ui-sans-serif, system-ui, sans-serif; }
        .combolite html { scroll-behavior: smooth; }
        @media (prefers-reduced-motion: no-preference) { :root { scroll-behavior: smooth; } }
      `}</style>

      {/* ---------- হেডার ---------- */}
      <header className="sticky top-0 z-40 border-b border-slate-200/70 bg-[#fbf8f1]/90 backdrop-blur">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3">
          <a href="#top" className="text-xl font-bold tracking-tight">
            Combo<span className="text-cyan-600">lite</span>
          </a>
          <nav className="flex items-center gap-2">
            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp")}
              className="hidden items-center gap-2 rounded-full border border-emerald-600 px-4 py-2 text-sm font-semibold text-emerald-700 transition hover:bg-emerald-50 sm:inline-flex"
            >
              হোয়াটসঅ্যাপ
            </a>
            <a
              href={`tel:${CONFIG.phoneTel}`}
              onClick={() => trackContact("phone")}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-sm font-semibold text-white transition hover:bg-slate-700"
            >
              কল করুন
            </a>
          </nav>
        </div>
      </header>

      <main id="top">
        {/* ---------- হিরো ---------- */}
        <section
          className="relative overflow-hidden bg-[#f1f8fa]"
        >
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-16 md:grid-cols-2 md:py-24">
            <div>
              <p className="mb-4 inline-block rounded-full bg-cyan-100 px-3 py-1 text-sm font-semibold text-cyan-800">
                ৩টি দরকারি জিনিস, ১টি প্যাকেজে
              </p>
              <h1 className="text-4xl font-bold leading-tight text-red-600 md:text-5xl md:leading-[1.15]">
                রাতে মশা থেকে মুক্তি, অন্ধকারে নিজে থেকে জ্বলা আলো, রিমোটও থাকবে হাতের কাছে
              </h1>
              <p className="mt-5 max-w-lg text-lg font-medium leading-relaxed text-green-900">
                {CONFIG.productName} কম্বোতে আছে মশা মারার ব্যাট, অটো সেন্সর লাইট আর রিমোট হোল্ডার। আলাদা আলাদা কিনতে যা লাগত, তার থেকে অনেক কমে।
              </p>

              <div className="mt-6 flex items-end gap-3">
                <span className="text-4xl font-bold text-slate-900">৳{bn(CONFIG.price)}</span>
                <span className="pb-1 text-lg text-slate-500 line-through">৳{bn(CONFIG.oldPrice)}</span>
                <span className="mb-1 rounded-md bg-cyan-400 px-2 py-0.5 text-sm font-bold text-slate-900">
                  {bn(discount)}% ছাড়
                </span>
              </div>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a
                  href="#order"
                  onClick={() => {
                    setPkgId("combo");
                    trackInitiateCheckout(PACKAGES[0]);
                  }}
                  className="inline-flex items-center justify-center rounded-xl bg-cyan-400 px-7 py-4 text-lg font-bold text-slate-900 shadow-lg shadow-cyan-500/20 transition hover:bg-cyan-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200"
                >
                  এখনই অর্ডার করুন
                </a>
                <a
                  href={CONFIG.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => trackContact("whatsapp")}
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-7 py-4 text-lg font-semibold text-slate-800 transition hover:bg-slate-100"
                >
                  <WhatsAppIcon /> হোয়াটসঅ্যাপে জানুন
                </a>
              </div>
            </div>

            {/* প্রোডাক্ট ইমেজ: public/combolite.webp */}
            <div className="relative mx-auto aspect-square w-full max-w-md overflow-hidden rounded-[2rem] bg-white shadow-sm ring-1 ring-slate-200">
              <Image
                src="/combolite.jpeg"
                alt="Combolite কম্বো: মশা মারার ব্যাট, অটো সেন্সর লাইট ও রিমোট হোল্ডার"
                fill
                priority
                sizes="(min-width: 768px) 448px, 100vw"
                className="object-contain"
              />
            </div>
          </div>
        </section>

        {/* ---------- ট্রাস্ট স্ট্রিপ ---------- */}
        <section className="border-b border-slate-200 bg-white">
          <ul className="mx-auto grid max-w-6xl gap-4 px-4 py-6 text-center text-sm font-semibold text-slate-700 sm:grid-cols-3 sm:text-base">
            <li>ক্যাশ অন ডেলিভারি</li>
            <li>পণ্য দেখে নিয়ে টাকা দিন</li>
            <li>{CONFIG.deliveryNote}</li>
          </ul>
        </section>

        {/* ---------- ফিচার ---------- */}
        <section className="mx-auto max-w-6xl px-4 py-16 md:py-20">
          <h2 className="max-w-2xl text-3xl font-bold leading-snug md:text-4xl">
            একটা প্যাকেজে ঘরের তিনটা ঝামেলার সমাধান
          </h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {features.map((f) => (
              <article key={f.title} className="rounded-2xl border border-slate-200 bg-white p-6">
                <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-cyan-100 text-cyan-700">
                  {f.icon}
                </div>
                <h3 className="text-xl font-bold">{f.title}</h3>
                <p className="mt-2 leading-relaxed text-slate-600">{f.body}</p>
              </article>
            ))}
          </div>
        </section>

        {/* ---------- বক্সে কী আছে + দাম ---------- */}
        <section className="bg-[#f1ead9]">
          <div className="mx-auto grid max-w-6xl gap-10 px-4 py-16 md:grid-cols-2 md:py-20">
            <div>
              <h2 className="text-3xl font-bold leading-snug">বক্স খুললে যা পাবেন</h2>
              <ul className="mt-6 space-y-3">
                {inBox.map((item) => (
                  <li key={item} className="flex items-start gap-3 text-lg text-slate-800">
                    <span className="mt-0.5 text-emerald-600">
                      <CheckIcon />
                    </span>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div className="self-center rounded-3xl bg-slate-900 p-8 text-white">
              <p className="text-slate-300">কম্বো অফার প্রাইস</p>
              <div className="mt-2 flex items-end gap-3">
                <span className="text-5xl font-bold text-cyan-300">৳{bn(CONFIG.price)}</span>
                <span className="pb-2 text-lg text-slate-400 line-through">৳{bn(CONFIG.oldPrice)}</span>
              </div>
              <p className="mt-3 text-slate-300">আপনি বাঁচাচ্ছেন ৳{bn(CONFIG.oldPrice - CONFIG.price)}</p>
              <a
                href="#order"
                onClick={() => {
                  setPkgId("combo");
                  trackInitiateCheckout(PACKAGES[0]);
                }}
                className="mt-6 inline-flex w-full items-center justify-center rounded-xl bg-cyan-400 px-6 py-4 text-lg font-bold text-slate-900 transition hover:bg-cyan-300 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200"
              >
                অর্ডার ফর্মে যান
              </a>
            </div>
          </div>
        </section>

        {/* ---------- প্যাকেজ বেছে নিন ---------- */}
        <section id="packages" className="mx-auto max-w-6xl scroll-mt-20 px-4 py-16 md:py-20">
          <h2 className="text-3xl font-bold leading-snug md:text-4xl">আপনার পছন্দের প্যাকেজ বেছে নিন</h2>
          <p className="mt-3 max-w-2xl text-slate-600">
            পুরো কম্বো নিতে পারেন, অথবা যেটা দরকার শুধু সেটাই নিন।
          </p>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {PACKAGES.map((p) => {
              const main = p.id === "combo";
              return (
                <article
                  key={p.id}
                  className={`relative flex flex-col rounded-2xl border bg-white p-6 ${
                    main ? "border-2 border-cyan-500 shadow-lg shadow-cyan-500/10" : "border-slate-200"
                  }`}
                >
                  {p.badge && (
                    <span className="absolute -top-3 left-6 rounded-full bg-cyan-500 px-3 py-1 text-xs font-bold text-white">
                      {p.badge}
                    </span>
                  )}
                  {p.image && (
                    <div className="relative mb-4 aspect-square w-full overflow-hidden rounded-xl bg-slate-50 ring-1 ring-slate-200">
                      <Image
                        src={p.image}
                        alt={p.name}
                        fill
                        sizes="(min-width: 768px) 360px, 100vw"
                        className="object-contain"
                      />
                    </div>
                  )}
                  <h3 className="text-xl font-bold">{p.name}</h3>
                  <div className="mt-3 flex items-end gap-2">
                    <span className="text-3xl font-bold">৳{bn(p.price)}</span>
                    {p.oldPrice && (
                      <span className="pb-0.5 text-slate-500 line-through">৳{bn(p.oldPrice)}</span>
                    )}
                  </div>
                  <ul className="mt-5 flex-1 space-y-2.5">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-2.5 text-slate-700">
                        <span className="mt-0.5 text-emerald-600">
                          <CheckIcon />
                        </span>
                        {item}
                      </li>
                    ))}
                  </ul>
                  <a
                    href="#order"
                    onClick={() => {
                      setPkgId(p.id);
                      trackInitiateCheckout(p);
                    }}
                    className={`mt-6 inline-flex items-center justify-center rounded-xl px-5 py-3 text-base font-bold transition focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-200 ${
                      main
                        ? "bg-cyan-400 text-slate-900 hover:bg-cyan-300"
                        : "bg-slate-900 text-white hover:bg-slate-700"
                    }`}
                  >
                    এই প্যাকেজ অর্ডার করুন
                  </a>
                </article>
              );
            })}
          </div>
        </section>

        {/* ---------- অর্ডার ফর্ম ---------- */}
        <section id="order" className="mx-auto max-w-2xl scroll-mt-20 px-4 py-16 md:py-20">
          <h2 className="text-3xl font-bold leading-snug md:text-4xl">অর্ডার করতে ফর্মটি পূরণ করুন</h2>
          <p className="mt-3 text-slate-600">
            অর্ডার দেওয়ার পর আমাদের টিম কল করে কনফার্ম করবে। টাকা দিবেন পণ্য হাতে পেয়ে।
          </p>

          {status === "success" ? (
            <div role="status" className="mt-8 rounded-2xl border border-emerald-300 bg-emerald-50 p-8 text-center">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-600 text-white">
                <CheckIcon />
              </div>
              <h3 className="text-2xl font-bold text-emerald-900">আপনার অর্ডার পেয়েছি</h3>
              <p className="mt-2 text-emerald-800">
                কিছুক্ষণের মধ্যে আমাদের টিম আপনাকে কল করে অর্ডার কনফার্ম করবে।
              </p>
              <button
                type="button"
                onClick={() => setStatus("idle")}
                className="mt-5 rounded-full border border-emerald-700 px-5 py-2 text-sm font-semibold text-emerald-800 transition hover:bg-emerald-100"
              >
                আরেকটি অর্ডার করুন
              </button>
            </div>
          ) : (
            <form
              onSubmit={handleSubmit}
              onFocus={() => trackInitiateCheckout(pkg)}
              noValidate
              className="mt-8 space-y-5 rounded-2xl border border-slate-200 bg-white p-6 md:p-8"
            >
              <div>
                <label htmlFor="name" className="mb-1.5 block font-semibold">
                  আপনার নাম
                </label>
                <input
                  id="name"
                  name="name"
                  type="text"
                  autoComplete="name"
                  placeholder="যেমন: মোঃ রাকিব হাসান"
                  aria-invalid={!!errors.name}
                  aria-describedby={errors.name ? "name-error" : undefined}
                  className={`${inputBase} ${errors.name ? "border-red-400" : "border-slate-300"}`}
                />
                {errors.name && (
                  <p id="name-error" className="mt-1.5 text-sm text-red-600">
                    {errors.name}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="phone" className="mb-1.5 block font-semibold">
                  মোবাইল নাম্বার
                </label>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  inputMode="tel"
                  autoComplete="tel"
                  placeholder="01XXXXXXXXX"
                  aria-invalid={!!errors.phone}
                  aria-describedby={errors.phone ? "phone-error" : undefined}
                  className={`${inputBase} ${errors.phone ? "border-red-400" : "border-slate-300"}`}
                />
                {errors.phone && (
                  <p id="phone-error" className="mt-1.5 text-sm text-red-600">
                    {errors.phone}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="address" className="mb-1.5 block font-semibold">
                  পূর্ণ ঠিকানা
                </label>
                <textarea
                  id="address"
                  name="address"
                  rows={3}
                  autoComplete="street-address"
                  placeholder="বাড়ি নং, রোড, এলাকা, থানা ও জেলা"
                  aria-invalid={!!errors.address}
                  aria-describedby={errors.address ? "address-error" : undefined}
                  className={`${inputBase} ${errors.address ? "border-red-400" : "border-slate-300"}`}
                />
                {errors.address && (
                  <p id="address-error" className="mt-1.5 text-sm text-red-600">
                    {errors.address}
                  </p>
                )}
              </div>

              <div>
                <label htmlFor="note" className="mb-1.5 block font-semibold">
                  নোট <span className="font-normal text-slate-500">(ঐচ্ছিক)</span>
                </label>
                <textarea
                  id="note"
                  name="note"
                  rows={2}
                  placeholder="ডেলিভারি নিয়ে কিছু বলার থাকলে লিখুন"
                  className={`${inputBase} border-slate-300`}
                />
              </div>

              <fieldset>
                <legend className="mb-1.5 block font-semibold">প্যাকেজ</legend>
                <div className="space-y-3">
                  {PACKAGES.map((p) => (
                    <label
                      key={p.id}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-cyan-200 ${
                        pkgId === p.id ? "border-cyan-500 bg-cyan-50" : "border-slate-300 bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="package"
                          value={p.id}
                          checked={pkgId === p.id}
                          onChange={() => setPkgId(p.id)}
                          className="h-4 w-4 accent-cyan-600"
                        />
                        <span className="font-medium">{p.name}</span>
                      </span>
                      <span className="text-sm font-semibold text-slate-700">৳{bn(p.price)}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <fieldset>
                <legend className="mb-1.5 block font-semibold">ডেলিভারি এলাকা</legend>
                <div className="grid gap-3 sm:grid-cols-2">
                  {(
                    [
                      ["inside", "ঢাকার ভেতরে"],
                      ["outside", "ঢাকার বাইরে"],
                    ] as const
                  ).map(([value, label]) => (
                    <label
                      key={value}
                      className={`flex cursor-pointer items-center justify-between gap-3 rounded-xl border px-4 py-3 transition has-[:focus-visible]:ring-4 has-[:focus-visible]:ring-cyan-200 ${
                        area === value ? "border-cyan-500 bg-cyan-50" : "border-slate-300 bg-white"
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <input
                          type="radio"
                          name="delivery_area"
                          value={value}
                          checked={area === value}
                          onChange={() => setArea(value)}
                          className="h-4 w-4 accent-cyan-600"
                        />
                        <span className="font-medium">{label}</span>
                      </span>
                      <span className="text-sm font-semibold text-slate-600">৳{bn(CONFIG.deliveryCharge[value])}</span>
                    </label>
                  ))}
                </div>
              </fieldset>

              <dl className="space-y-2 rounded-xl bg-cyan-50 px-4 py-4 text-slate-800">
                <div className="flex items-center justify-between">
                  <dt>{pkg.name}</dt>
                  <dd className="font-semibold">৳{bn(pkg.price)}</dd>
                </div>
                <div className="flex items-center justify-between">
                  <dt>ডেলিভারি চার্জ</dt>
                  <dd className="font-semibold">৳{bn(delivery)}</dd>
                </div>
                <div className="flex items-center justify-between border-t border-cyan-200 pt-2 text-lg font-bold">
                  <dt>সর্বমোট</dt>
                  <dd>৳{bn(total)}</dd>
                </div>
              </dl>

              {status === "error" && (
                <p role="alert" className="rounded-xl bg-red-50 px-4 py-3 text-red-700">
                  অর্ডার পাঠানো যায়নি। ইন্টারনেট চেক করে আবার চেষ্টা করুন, অথবা সরাসরি কল বা হোয়াটসঅ্যাপ করুন।
                </p>
              )}

              <button
                type="submit"
                disabled={status === "sending"}
                className="w-full rounded-xl bg-slate-900 px-6 py-4 text-lg font-bold text-white transition hover:bg-slate-700 focus:outline-none focus-visible:ring-4 focus-visible:ring-cyan-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {status === "sending" ? "অর্ডার পাঠানো হচ্ছে..." : `অর্ডার কনফার্ম করুন (৳${bn(total)})`}
              </button>
            </form>
          )}

          <div className="mt-6 flex flex-col gap-3 sm:flex-row">
            <a
              href={`tel:${CONFIG.phoneTel}`}
              onClick={() => trackContact("phone")}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-5 py-3 font-semibold transition hover:bg-slate-50"
            >
              <PhoneIcon /> {CONFIG.phoneDisplay}
            </a>
            <a
              href={CONFIG.whatsappLink}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => trackContact("whatsapp")}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-emerald-600 px-5 py-3 font-semibold text-white transition hover:bg-emerald-700"
            >
              <WhatsAppIcon /> হোয়াটসঅ্যাপে মেসেজ করুন
            </a>
          </div>
        </section>

        {/* ---------- FAQ ---------- */}
        <section className="bg-white">
          <div className="mx-auto max-w-3xl px-4 py-16 md:py-20">
            <h2 className="text-3xl font-bold">সাধারণ কিছু প্রশ্ন</h2>
            <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
              {faqs.map((f) => (
                <details key={f.q} className="group py-4">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 text-lg font-semibold [&::-webkit-details-marker]:hidden">
                    {f.q}
                    <span className="text-2xl text-cyan-600 transition group-open:rotate-45" aria-hidden="true">
                      +
                    </span>
                  </summary>
                  <p className="mt-3 leading-relaxed text-slate-600">{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>
      </main>

      {/* ---------- ফুটার ---------- */}
      <footer className="bg-[#0c1424] pb-28 pt-10 text-center text-sm text-slate-400 md:pb-10">
        <p className="text-lg font-bold text-white">
          Combo<span className="text-cyan-400">lite</span>
        </p>
        <p className="mt-2">কল: {CONFIG.phoneDisplay}</p>
        <p className="mt-4">© {new Date().getFullYear()} {CONFIG.productName}। সর্বস্বত্ব সংরক্ষিত।</p>
      </footer>

      {/* ---------- মোবাইলের ফিক্সড বার ---------- */}
      <div className="fixed inset-x-0 bottom-0 z-50 grid grid-cols-3 gap-2 border-t border-slate-200 bg-white/95 p-2 backdrop-blur md:hidden">
        <a
          href={`tel:${CONFIG.phoneTel}`}
          onClick={() => trackContact("phone")}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-slate-900 py-3 text-sm font-semibold text-white"
        >
          <PhoneIcon /> কল
        </a>
        <a
          href={CONFIG.whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackContact("whatsapp")}
          className="flex items-center justify-center gap-1.5 rounded-lg bg-emerald-600 py-3 text-sm font-semibold text-white"
        >
          <WhatsAppIcon /> হোয়াটসঅ্যাপ
        </a>
        <a
          href="#order"
          onClick={() => trackInitiateCheckout(pkg)}
          className="flex items-center justify-center rounded-lg bg-cyan-400 py-3 text-sm font-bold text-slate-900"
        >
          অর্ডার
        </a>
      </div>

      {/* ---------- ডেস্কটপের ফ্লোটিং হোয়াটসঅ্যাপ ---------- */}
      <a
        href={CONFIG.whatsappLink}
        target="_blank"
        rel="noopener noreferrer"
        onClick={() => trackContact("whatsapp")}
        aria-label="হোয়াটসঅ্যাপে মেসেজ করুন"
        className="fixed bottom-6 right-6 z-50 hidden h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-white shadow-lg transition hover:bg-emerald-700 md:flex"
      >
        <WhatsAppIcon />
      </a>
    </div>
  );
}