"use client";

import Image, { type StaticImageData } from "next/image";
import { useState } from "react";
import calcula from "@/public/work/calcula-keypad.webp";
import wordkeep from "@/public/work/wordkeep-preview.webp";
import wordkeepComparison from "@/public/work/wordkeep-comparison.webp";
import quietguardComparison from "@/public/work/quietguard-comparison.webp";
import sdkComparison from "@/public/work/sdk-monitor-comparison.webp";
import changeDetail from "@/public/work/change-detection-detail.webp";
import luminaDetail from "@/public/work/lumina-detail.webp";
import keepout from "@/public/work/kotlin-reforge-before-after.webp";
import quietguard from "@/public/work/quietguard.webp";
import changeDetection from "@/public/work/changedetection.jpg";
import sdkMonitor from "@/public/work/sdkmonitor.jpg";
import wifiWeakspot from "@/public/work/wifi-weakspot.webp";
import lumina from "@/public/work/lumina.webp";
import { Arrow } from "./work";

interface ReforgeApp {
  name: string;
  description: string;
  image: StaticImageData;
  alt: string;
  demo?: string;
  detail?: { image: StaticImageData; alt: string; action: string };
}

const apps: ReforgeApp[] = [
  {
    name: "Calcula",
    description: "A scientific calculator with a second function on every key. Flick the 7 up for sine, or plot an equation to see its graph.",
    image: calcula,
    alt: "The 7 key lifted above Calcula’s keypad to reveal sine",
    demo: "calcula/",
  },
  {
    name: "Wordkeep",
    description: "A Markdown notebook rebuilt from Markor. Write a note, preview it, and keep it as a plain-text file.",
    image: wordkeep,
    alt: "Wordkeep’s notebook and Markdown editor on tablet and phone",
    detail: { image: wordkeepComparison, alt: "Markor and Wordkeep editors side by side", action: "Compare the redesign" },
  },
  {
    name: "Keepout",
    description: "A firewall with encrypted DNS. Explore sample network connections and see which apps reach each address.",
    image: keepout,
    alt: "The original Rethink firewall beside its redesign as Keepout",
    demo: "keepout/",
  },
  {
    name: "QuietGuard",
    description: "Choose which apps can use Wi-Fi or mobile data. The demo shows the rules for a sample set of Android apps.",
    image: quietguard,
    alt: "QuietGuard showing which apps have network access",
    detail: { image: quietguardComparison, alt: "NetGuard and QuietGuard side by side", action: "Compare the redesign" },
  },
  {
    name: "ChangeDetection",
    description: "Watch a page for changes. When a price drops or a deadline moves, open the alert to see exactly what changed.",
    image: changeDetection,
    alt: "ChangeDetection’s watched pages, highlighted changes, and notifications",
    detail: { image: changeDetail, alt: "A watched product page with a price change highlighted", action: "See a tracked change" },
  },
  {
    name: "SDK Monitor",
    description: "See which Android version each installed app targets. Browse sample apps and follow their version history.",
    image: sdkMonitor,
    alt: "SDK Monitor listing installed apps and their target versions",
    detail: { image: sdkComparison, alt: "The old and rebuilt SDK Monitor screens side by side", action: "Compare the redesign" },
  },
  {
    name: "WiFi Weakspot",
    description: "Find weak Wi-Fi room by room. Explore a signal map and compare channels using sample readings.",
    image: wifiWeakspot,
    alt: "WiFi Weakspot charting nearby networks by channel",
    demo: "wifi-weakspot/",
  },
  {
    name: "Lumina",
    description: "A remote desktop for Hyprland. Move between workspaces and control desktop windows from a phone or tablet.",
    image: lumina,
    alt: "Lumina’s saved computers and a remote desktop session",
    detail: { image: luminaDetail, alt: "Lumina’s remote desktop on larger screens", action: "See the desktop view" },
  },
];

export function ReforgeShowcase({ demosUrl }: { demosUrl: string }) {
  const [selected, setSelected] = useState(0);
  const [active, setActive] = useState(false);
  const app = apps[selected];
  const demoUrl = app.demo && new URL(app.demo, demosUrl).href;

  const detail = active ? app.detail : undefined;
  const action = demoUrl ? `Try ${app.name} here` : app.detail?.action;

  return (
    <div className="grid overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-[minmax(15rem,.72fr)_minmax(0,1.28fr)]">
      <div className="flex flex-col items-start justify-center p-5 sm:p-8">
        <label htmlFor="reforge-app" className="mb-2 text-sm text-muted">Choose an app</label>
        <select
          id="reforge-app"
          value={selected}
          onChange={(event) => {
            setSelected(Number(event.target.value));
            setActive(false);
          }}
          className="min-h-11 w-full max-w-72 cursor-pointer rounded-lg border border-border-strong bg-background px-3 text-lg font-medium"
        >
          {apps.map((item, index) => <option key={item.name} value={index}>{item.name}</option>)}
        </select>
        <p className="mt-4 max-w-[38ch] leading-relaxed text-muted">{app.description}</p>
        {action && (
          <div className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-1">
            <button
              type="button"
              aria-controls="reforge-preview"
              onClick={() => setActive(!active)}
              className="min-h-11 cursor-pointer rounded-full bg-foreground px-5 text-sm font-medium text-background hover:opacity-85"
            >
              {active ? (demoUrl ? "Close demo" : "Back to preview") : action}
            </button>
            {active && demoUrl && (
              <a href={demoUrl} target="_blank" rel="noopener noreferrer" className="inline-flex min-h-11 items-center gap-1 text-sm underline underline-offset-4">
                Open in a new tab <Arrow />
              </a>
            )}
          </div>
        )}
      </div>

      <div id="reforge-preview" className="relative flex min-w-0 items-center justify-center bg-background">
        {active && demoUrl ? (
          <iframe src={demoUrl} title={`${app.name} interactive demo`} className="h-[min(70svh,36rem)] min-h-80 w-full border-0" />
        ) : app.image === calcula ? (
          <div className="relative h-full min-h-64 w-full overflow-hidden bg-[#ffe691] sm:min-h-80">
            <Image src={app.image} alt={app.alt} preload sizes="(max-width: 767px) 76vw, 380px"
              className="absolute top-1/2 left-1/2 w-[72%] max-w-96 -translate-x-1/2 -translate-y-1/2 drop-shadow-[0_8px_14px_rgba(78,54,14,0.22)]" />
          </div>
        ) : (
          <Image src={detail?.image ?? app.image} alt={detail?.alt ?? app.alt} sizes="(max-width: 767px) 90vw, 650px"
            className="h-64 w-full object-contain sm:h-80" />
        )}
      </div>
    </div>
  );
}
