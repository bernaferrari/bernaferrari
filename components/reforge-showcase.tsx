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
import calculaIcon from "@/public/work/calcula-icon.png";
import wordkeepIcon from "@/public/work/wordkeep-icon.png";
import keepoutIcon from "@/public/work/keepout-icon.png";
import quietGuardIcon from "@/public/work/quietguard-icon.png";
import changeDetectionIcon from "@/public/work/changedetection-icon.png";
import sdkMonitorIcon from "@/public/work/sdkmonitor-icon.png";
import wifiWeakspotIcon from "@/public/work/wifi-weakspot-icon.png";
import luminaIcon from "@/public/work/lumina-icon.png";
import { Arrow } from "./work";

interface ReforgeApp {
  name: string;
  icon: StaticImageData;
  description: string;
  image: StaticImageData;
  alt: string;
  demo?: string;
  detail?: { image: StaticImageData; alt: string; action: string };
}

const apps: ReforgeApp[] = [
  {
    name: "Calcula",
    icon: calculaIcon,
    description: "A scientific calculator with a second function on every key. Flick the 7 up for sine, or plot an equation to see its graph.",
    image: calcula,
    alt: "The 7 key lifted above Calcula’s keypad to reveal sine",
    demo: "calcula/",
  },
  {
    name: "Wordkeep",
    icon: wordkeepIcon,
    description: "A Markdown notebook rebuilt from Markor. Write a note, preview it, and keep it as a plain-text file.",
    image: wordkeep,
    alt: "Wordkeep’s notebook and Markdown editor on tablet and phone",
    detail: { image: wordkeepComparison, alt: "Markor and Wordkeep editors side by side", action: "Compare the redesign" },
  },
  {
    name: "Keepout",
    icon: keepoutIcon,
    description: "A firewall with encrypted DNS. Explore sample network connections and see which apps reach each address.",
    image: keepout,
    alt: "The original Rethink firewall beside its redesign as Keepout",
    demo: "keepout/",
  },
  {
    name: "QuietGuard",
    icon: quietGuardIcon,
    description: "Choose which apps can use Wi-Fi or mobile data. The demo shows the rules for a sample set of Android apps.",
    image: quietguard,
    alt: "QuietGuard showing which apps have network access",
    detail: { image: quietguardComparison, alt: "NetGuard and QuietGuard side by side", action: "Compare the redesign" },
  },
  {
    name: "ChangeDetection",
    icon: changeDetectionIcon,
    description: "Watch a page for changes. When a price drops or a deadline moves, open the alert to see exactly what changed.",
    image: changeDetection,
    alt: "ChangeDetection’s watched pages, highlighted changes, and notifications",
    detail: { image: changeDetail, alt: "A watched product page with a price change highlighted", action: "See a tracked change" },
  },
  {
    name: "SDK Monitor",
    icon: sdkMonitorIcon,
    description: "See which Android version each installed app targets. Browse sample apps and follow their version history.",
    image: sdkMonitor,
    alt: "SDK Monitor listing installed apps and their target versions",
    detail: { image: sdkComparison, alt: "The old and rebuilt SDK Monitor screens side by side", action: "Compare the redesign" },
  },
  {
    name: "WiFi Weakspot",
    icon: wifiWeakspotIcon,
    description: "Find weak Wi-Fi room by room. Explore a signal map and compare channels using sample readings.",
    image: wifiWeakspot,
    alt: "WiFi Weakspot charting nearby networks by channel",
    demo: "wifi-weakspot/",
  },
  {
    name: "Lumina",
    icon: luminaIcon,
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
    <>
      <fieldset className="mb-4 grid grid-cols-4 gap-1 sm:mb-6 sm:gap-2 lg:grid-cols-8">
        <legend className="sr-only">Choose a Reforge app to preview</legend>
        {apps.map((item, index) => (
          <label key={item.name} className="relative cursor-pointer">
            <input
              type="radio"
              name="reforge-app"
              value={item.name}
              checked={index === selected}
              onChange={() => {
                setSelected(index);
                setActive(false);
              }}
              aria-controls="reforge-selection"
              className="peer sr-only"
            />
            <span className="flex h-full flex-col items-center gap-2 rounded-xl border border-transparent px-1 py-2.5 text-center text-xs leading-tight text-muted hover:bg-surface peer-checked:border-border-strong peer-checked:bg-surface peer-checked:font-semibold peer-checked:text-foreground peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 sm:py-3 sm:text-sm">
              <Image src={item.icon} alt="" sizes="(min-width: 640px) 56px, 44px" className="size-11 rounded-[22%] object-contain sm:size-14" />
              <span>{item.name === "ChangeDetection" ? <>Change<wbr />Detection</> : item.name}</span>
            </span>
          </label>
        ))}
      </fieldset>
      <div id="reforge-selection" className="grid overflow-hidden rounded-2xl border border-border bg-surface md:grid-cols-[minmax(15rem,.72fr)_minmax(0,1.28fr)]">
        <div className="flex flex-col items-start justify-center p-5 sm:p-8">
          <h3 className="text-2xl font-semibold tracking-tight">{app.name}</h3>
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
    </>
  );
}
