"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { Download, Copy, Plus, Trash2, LogOut, ChartColumn, Info } from "lucide-react";
import type { MenuData, MenuItem, Restaurant } from "@/lib/types";

type Tab = "menu" | "specials" | "hours" | "settings" | "analytics";

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");

function download(name: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2) + "\n"], { type: "application/json" });
  const a = document.createElement("a");
  a.href = URL.createObjectURL(blob);
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}

export default function AdminDashboard({ initialMenu, initialRestaurant }: { initialMenu: MenuData; initialRestaurant: Restaurant }) {
  const [menu, setMenu] = useState<MenuData>(() => structuredClone(initialMenu));
  const [r, setR] = useState<Restaurant>(() => structuredClone(initialRestaurant));
  const [tab, setTab] = useState<Tab>("menu");
  const [filter, setFilter] = useState("all");
  const [previews, setPreviews] = useState<Record<string, string>>({});
  const [copied, setCopied] = useState<string | null>(null);

  const dirty = useMemo(
    () => JSON.stringify(menu) !== JSON.stringify(initialMenu) || JSON.stringify(r) !== JSON.stringify(initialRestaurant),
    [menu, r, initialMenu, initialRestaurant],
  );

  const updateItem = (id: string, patch: Partial<MenuItem>) =>
    setMenu((m) => ({ ...m, items: m.items.map((i) => (i.id === id ? { ...i, ...patch } : i)) }));

  const addItem = (category: string) => {
    const name = window.prompt("Dish name?");
    if (!name) return;
    const id = slugify(name);
    if (menu.items.some((i) => i.id === id)) return window.alert("A dish with that name already exists.");
    setMenu((m) => ({
      ...m,
      items: [...m.items, { id, name, category, description: null, price: null, image: null, featured: false, popular: false, available: true }],
    }));
  };

  const removeItem = (id: string) => {
    if (window.confirm("Remove this dish from the menu?")) setMenu((m) => ({ ...m, items: m.items.filter((i) => i.id !== id) }));
  };

  const copy = async (label: string, data: unknown) => {
    await navigator.clipboard.writeText(JSON.stringify(data, null, 2));
    setCopied(label);
    setTimeout(() => setCopied(null), 1600);
  };

  const items = menu.items.filter((i) => filter === "all" || i.category === filter);
  const tabs: { id: Tab; label: string }[] = [
    { id: "menu", label: "Menu & prices" },
    { id: "specials", label: "Daily specials" },
    { id: "hours", label: "Hours" },
    { id: "settings", label: "Announcement & links" },
    { id: "analytics", label: "Analytics" },
  ];

  const input = "w-full rounded-lg border border-char/15 bg-white px-3 py-2 text-sm focus:border-flame focus:outline-none";

  return (
    <div className="mx-auto max-w-7xl px-4 py-8 md:px-8">
      <header className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex items-center gap-4">
          <Image src="/branding/logo-mark-dark.png" alt="" width={780} height={710} className="h-14 w-auto" />
          <div>
            <h1 className="display text-4xl">Dashboard</h1>
            <p className="text-sm text-char/60">{r.name}</p>
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-2">
          {dirty && <span className="rounded-full bg-gold px-3 py-1 text-xs font-bold">Unpublished changes</span>}
          <button onClick={() => download("menu.json", menu)} className="btn btn-dark !py-2.5 !text-[0.7rem]">
            <Download className="h-4 w-4" /> menu.json
          </button>
          <button onClick={() => download("restaurant.json", r)} className="btn btn-dark !py-2.5 !text-[0.7rem]">
            <Download className="h-4 w-4" /> restaurant.json
          </button>
          <form action="/api/admin/logout" method="post">
            <button className="btn btn-ghost !py-2.5 !text-[0.7rem]" type="submit">
              <LogOut className="h-4 w-4" /> Sign out
            </button>
          </form>
        </div>
      </header>

      <div className="mt-6 flex gap-3 rounded-2xl border border-flame/30 bg-white p-4 text-sm leading-relaxed">
        <Info className="mt-0.5 h-5 w-5 shrink-0 text-flame" />
        <p>
          <strong>How publishing works:</strong> make your edits here, download the updated <code>menu.json</code> / <code>restaurant.json</code>, and upload them to the{" "}
          <code>data/</code> folder of the GitHub repo. Vercel redeploys the site automatically in about a minute. New photos go in <code>public/menu/</code>. (A
          database-backed version with instant publishing can be added with Supabase.)
        </p>
      </div>

      <nav className="no-scrollbar mt-8 flex gap-2 overflow-x-auto" aria-label="Dashboard sections">
        {tabs.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`shrink-0 rounded-full px-4 py-2 text-sm font-bold ${tab === t.id ? "bg-char text-offwhite" : "bg-white hover:bg-char/5"}`}
          >
            {t.label}
          </button>
        ))}
      </nav>

      {tab === "menu" && (
        <section className="mt-6">
          <div className="flex flex-wrap items-center gap-3">
            <select value={filter} onChange={(e) => setFilter(e.target.value)} className={`${input} !w-auto`} aria-label="Filter by category">
              <option value="all">All categories</option>
              {menu.categories.map((c) => (
                <option key={c.id} value={c.id}>
                  {c.name}
                </option>
              ))}
            </select>
            <button onClick={() => addItem(filter === "all" ? menu.categories[0].id : filter)} className="btn btn-flame !py-2.5 !text-[0.7rem]">
              <Plus className="h-4 w-4" /> Add dish
            </button>
            <label className="ml-auto flex items-center gap-2 text-sm font-semibold">
              <input
                type="checkbox"
                checked={r.settings.showPrices}
                onChange={(e) => setR({ ...r, settings: { ...r.settings, showPrices: e.target.checked } })}
              />
              Show prices on the website
            </label>
          </div>

          <ul className="mt-5 space-y-3">
            {items.map((i) => (
              <li key={i.id} className="grid gap-4 rounded-2xl bg-white p-4 shadow-sm md:grid-cols-[96px_1fr_auto]">
                <div className="relative h-24 w-24 overflow-hidden rounded-xl bg-char/10">
                  {(previews[i.id] || i.image) && (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={previews[i.id] || (i.image as string)} alt="" className="h-full w-full object-cover" />
                  )}
                  <label className="absolute inset-x-1 bottom-1 cursor-pointer rounded-md bg-black/60 py-0.5 text-center text-[0.6rem] font-bold text-white">
                    Photo
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => {
                        const f = e.target.files?.[0];
                        if (!f) return;
                        setPreviews((p) => ({ ...p, [i.id]: URL.createObjectURL(f) }));
                        updateItem(i.id, { image: `/menu/${i.id}.webp` });
                        window.alert(`Save this photo as public/menu/${i.id}.webp in the repo (WebP recommended).`);
                      }}
                    />
                  </label>
                </div>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                  <label className="text-xs font-bold sm:col-span-2">
                    Name
                    <input className={`${input} mt-1`} value={i.name} onChange={(e) => updateItem(i.id, { name: e.target.value })} />
                  </label>
                  <label className="text-xs font-bold">
                    Price (USD, blank = hidden)
                    <input
                      className={`${input} mt-1`}
                      inputMode="decimal"
                      value={i.price ?? ""}
                      onChange={(e) => {
                        const v = e.target.value.trim();
                        updateItem(i.id, { price: v === "" || Number.isNaN(Number(v)) ? null : Number(v) });
                      }}
                    />
                  </label>
                  <label className="text-xs font-bold">
                    Category
                    <select className={`${input} mt-1`} value={i.category} onChange={(e) => updateItem(i.id, { category: e.target.value })}>
                      {menu.categories.map((c) => (
                        <option key={c.id} value={c.id}>
                          {c.name}
                        </option>
                      ))}
                    </select>
                  </label>
                  <label className="text-xs font-bold sm:col-span-2 lg:col-span-4">
                    Description (only what the kitchen confirms)
                    <textarea
                      rows={2}
                      className={`${input} mt-1`}
                      value={i.description ?? ""}
                      onChange={(e) => updateItem(i.id, { description: e.target.value.trim() ? e.target.value : null })}
                    />
                  </label>
                </div>
                <div className="flex flex-row flex-wrap items-start gap-3 text-sm md:flex-col">
                  <label className="flex items-center gap-2 font-semibold">
                    <input type="checkbox" checked={i.available} onChange={(e) => updateItem(i.id, { available: e.target.checked })} /> Available
                  </label>
                  <label className="flex items-center gap-2 font-semibold">
                    <input type="checkbox" checked={i.featured} onChange={(e) => updateItem(i.id, { featured: e.target.checked })} /> Featured
                  </label>
                  <label className="flex items-center gap-2 font-semibold">
                    <input type="checkbox" checked={i.popular} onChange={(e) => updateItem(i.id, { popular: e.target.checked })} /> Popular
                  </label>
                  <button onClick={() => removeItem(i.id)} className="flex items-center gap-1 text-xs font-bold text-burnt hover:underline">
                    <Trash2 className="h-3.5 w-3.5" /> Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </section>
      )}

      {tab === "specials" && (
        <section className="mt-6 space-y-3">
          <p className="text-sm text-char/70">Specials appear at the top of the menu under “Daily Specials”. Uncheck “Available” to hide an old special.</p>
          {menu.items
            .filter((i) => i.category === "daily-specials")
            .map((i) => (
              <div key={i.id} className="grid gap-3 rounded-2xl bg-white p-4 shadow-sm sm:grid-cols-[1fr_140px_auto]">
                <input className={input} value={i.name} onChange={(e) => updateItem(i.id, { name: e.target.value })} aria-label="Special name" />
                <input
                  className={input}
                  value={i.price ?? ""}
                  inputMode="decimal"
                  placeholder="Price"
                  aria-label="Special price"
                  onChange={(e) => updateItem(i.id, { price: e.target.value === "" ? null : Number(e.target.value) || null })}
                />
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input type="checkbox" checked={i.available} onChange={(e) => updateItem(i.id, { available: e.target.checked })} /> Available
                </label>
                <textarea
                  className={`${input} sm:col-span-3`}
                  rows={2}
                  value={i.description ?? ""}
                  aria-label="Special description"
                  onChange={(e) => updateItem(i.id, { description: e.target.value || null })}
                />
              </div>
            ))}
          <button onClick={() => addItem("daily-specials")} className="btn btn-flame !py-2.5 !text-[0.7rem]">
            <Plus className="h-4 w-4" /> New special
          </button>
        </section>
      )}

      {tab === "hours" && (
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <ul className="space-y-3">
            {r.hours.map((h, idx) => (
              <li key={h.day} className="grid items-center gap-3 sm:grid-cols-[140px_1fr_1fr_auto]">
                <span className="font-bold">{h.day}</span>
                <input
                  type="time"
                  className={input}
                  value={h.open ?? ""}
                  disabled={!h.open}
                  onChange={(e) => setR({ ...r, hours: r.hours.map((x, k) => (k === idx ? { ...x, open: e.target.value } : x)) })}
                  aria-label={`${h.day} opening time`}
                />
                <input
                  type="time"
                  className={input}
                  value={h.close ?? ""}
                  disabled={!h.open}
                  onChange={(e) => setR({ ...r, hours: r.hours.map((x, k) => (k === idx ? { ...x, close: e.target.value } : x)) })}
                  aria-label={`${h.day} closing time`}
                />
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input
                    type="checkbox"
                    checked={!h.open}
                    onChange={(e) =>
                      setR({
                        ...r,
                        hours: r.hours.map((x, k) => (k === idx ? (e.target.checked ? { ...x, open: null, close: null } : { ...x, open: "11:00", close: "20:00" }) : x)),
                      })
                    }
                  />
                  Closed
                </label>
              </li>
            ))}
          </ul>
          <h3 className="display mt-10 text-3xl">Holiday hours</h3>
          <p className="text-sm text-char/60">Only holidays marked “Confirmed” change the live open/closed badge.</p>
          <ul className="mt-4 space-y-3">
            {r.holidays.map((h, idx) => (
              <li key={`${h.date}-${idx}`} className="grid items-center gap-3 sm:grid-cols-[160px_1fr_110px_110px_auto_auto]">
                <input type="date" className={input} value={h.date} onChange={(e) => setR({ ...r, holidays: r.holidays.map((x, k) => (k === idx ? { ...x, date: e.target.value } : x)) })} aria-label="Holiday date" />
                <input className={input} value={h.label} onChange={(e) => setR({ ...r, holidays: r.holidays.map((x, k) => (k === idx ? { ...x, label: e.target.value } : x)) })} aria-label="Holiday name" />
                <input type="time" className={input} value={h.open ?? ""} onChange={(e) => setR({ ...r, holidays: r.holidays.map((x, k) => (k === idx ? { ...x, open: e.target.value || null } : x)) })} aria-label="Holiday open (blank = closed)" />
                <input type="time" className={input} value={h.close ?? ""} onChange={(e) => setR({ ...r, holidays: r.holidays.map((x, k) => (k === idx ? { ...x, close: e.target.value || null } : x)) })} aria-label="Holiday close" />
                <label className="flex items-center gap-2 text-sm font-semibold">
                  <input type="checkbox" checked={h.confirmed} onChange={(e) => setR({ ...r, holidays: r.holidays.map((x, k) => (k === idx ? { ...x, confirmed: e.target.checked } : x)) })} /> Confirmed
                </label>
                <button onClick={() => setR({ ...r, holidays: r.holidays.filter((_, k) => k !== idx) })} className="text-burnt" aria-label="Remove holiday">
                  <Trash2 className="h-4 w-4" />
                </button>
              </li>
            ))}
          </ul>
          <button
            onClick={() => setR({ ...r, holidays: [...r.holidays, { date: "", label: "Holiday", open: null, close: null, confirmed: false }] })}
            className="btn btn-ghost mt-4 !py-2.5 !text-[0.7rem]"
          >
            <Plus className="h-4 w-4" /> Add holiday
          </button>
        </section>
      )}

      {tab === "settings" && (
        <section className="mt-6 grid gap-5 rounded-2xl bg-white p-6 shadow-sm">
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" checked={r.announcement.enabled} onChange={(e) => setR({ ...r, announcement: { ...r.announcement, enabled: e.target.checked } })} />
            Show announcement bar
          </label>
          <label className="text-xs font-bold">
            Announcement text
            <input className={`${input} mt-1`} value={r.announcement.text} onChange={(e) => setR({ ...r, announcement: { ...r.announcement, text: e.target.value } })} />
          </label>
          <label className="text-xs font-bold">
            Online ordering link (DoorDash)
            <input className={`${input} mt-1`} value={r.links.order} onChange={(e) => setR({ ...r, links: { ...r.links, order: e.target.value } })} />
          </label>
          <label className="text-xs font-bold">
            Instagram link
            <input className={`${input} mt-1`} value={r.links.instagram} onChange={(e) => setR({ ...r, links: { ...r.links, instagram: e.target.value } })} />
          </label>
          <label className="text-xs font-bold">
            Price note shown on the menu
            <input className={`${input} mt-1`} value={r.settings.priceNote} onChange={(e) => setR({ ...r, settings: { ...r.settings, priceNote: e.target.value } })} />
          </label>
          <label className="flex items-center gap-2 font-semibold">
            <input type="checkbox" checked={r.settings.demoCartEnabled} onChange={(e) => setR({ ...r, settings: { ...r.settings, demoCartEnabled: e.target.checked } })} />
            Show demo “order list” on the menu
          </label>
          <label className="flex items-center gap-2 font-semibold">
            <input
              type="checkbox"
              checked={r.ratings.google.verified}
              onChange={(e) => setR({ ...r, ratings: { ...r.ratings, google: { ...r.ratings.google, verified: e.target.checked } } })}
            />
            Google rating verified (publishes it to search engines)
          </label>
          <div className="flex gap-2">
            <button onClick={() => copy("restaurant", r)} className="btn btn-ghost !py-2.5 !text-[0.7rem]">
              <Copy className="h-4 w-4" /> {copied === "restaurant" ? "Copied!" : "Copy restaurant.json"}
            </button>
            <button onClick={() => copy("menu", menu)} className="btn btn-ghost !py-2.5 !text-[0.7rem]">
              <Copy className="h-4 w-4" /> {copied === "menu" ? "Copied!" : "Copy menu.json"}
            </button>
          </div>
        </section>
      )}

      {tab === "analytics" && (
        <section className="mt-6 rounded-2xl bg-white p-6 shadow-sm">
          <div className="flex items-center gap-3">
            <ChartColumn className="h-6 w-6 text-flame" />
            <h2 className="display text-3xl">Website analytics</h2>
          </div>
          <p className="mt-3 text-char/70">
            Visitor numbers, top pages and referrers are collected by Vercel Analytics (enable it in the Vercel project → Analytics tab). If a Google Analytics ID is set
            in <code>NEXT_PUBLIC_GA_ID</code>, data also appears in Google Analytics.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href="https://vercel.com/dashboard" target="_blank" rel="noopener noreferrer" className="btn btn-dark !py-2.5 !text-[0.7rem]">
              Open Vercel Analytics
            </a>
            <a href="https://analytics.google.com/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5 !text-[0.7rem]">
              Open Google Analytics
            </a>
            <a href="https://business.google.com/" target="_blank" rel="noopener noreferrer" className="btn btn-ghost !py-2.5 !text-[0.7rem]">
              Google Business Profile
            </a>
          </div>
        </section>
      )}
    </div>
  );
}
