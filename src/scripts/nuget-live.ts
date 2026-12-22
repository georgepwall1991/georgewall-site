/**
 * Live NuGet download counts.
 *
 * The build bakes in the counts NuGet reported at deploy time. This refreshes
 * them in the visitor's browser from the public search API (CORS-enabled, no
 * key), so the figures stay current between deploys. Results are cached in
 * localStorage for an hour. Any failure leaves the build-time figures alone.
 *
 * Markup hooks:
 *   data-nuget="<PackageId>"        → that package's count
 *   data-nuget-version="<PackageId>" → that package's version (prefixed "v")
 *   data-nuget-total                → sum of every package, "353,887"
 *   data-nuget-total-k              → sum as "353K+"
 *   data-nuget-bar="<PackageId>"    → sets --w relative to the largest package
 *   data-nuget-share="<PackageId>"  → sets --share as that package's % of the total
 *   data-nuget-pct="<PackageId>"    → that package's share as text, "35.7%"
 */
import { PACKAGE_IDS } from "../data/nuget";
import { formatCount, formatThousandsPlus } from "../lib/format";

interface Live {
  version: string;
  downloads: number;
}

const CACHE_KEY = "nuget-live-v1";
const TTL = 60 * 60 * 1000;

async function fetchOne(id: string, signal: AbortSignal): Promise<[string, Live] | null> {
  const q = encodeURIComponent(`packageid:${id}`);
  const res = await fetch(
    `https://azuresearch-usnc.nuget.org/query?q=${q}&prerelease=true&take=5`,
    { signal },
  );
  if (!res.ok) return null;
  const body = (await res.json()) as {
    data?: { id?: string; version?: string; totalDownloads?: number }[];
  };
  const hit = body.data?.find((p) => p.id?.toLowerCase() === id.toLowerCase());
  if (!hit?.version || !Number.isFinite(hit.totalDownloads)) return null;
  return [id, { version: hit.version, downloads: hit.totalDownloads! }];
}

async function load(): Promise<Record<string, Live> | null> {
  try {
    const cached = JSON.parse(localStorage.getItem(CACHE_KEY) ?? "null");
    if (cached && Date.now() - cached.at < TTL) return cached.data;
  } catch {
    /* storage blocked or corrupt: fetch fresh */
  }

  const controller = new AbortController();
  const timer = window.setTimeout(() => controller.abort(), 6000);
  try {
    const results = await Promise.allSettled(
      PACKAGE_IDS.map((id) => fetchOne(id, controller.signal)),
    );
    const data: Record<string, Live> = {};
    for (const r of results) if (r.status === "fulfilled" && r.value) data[r.value[0]] = r.value[1];
    // Only trust a complete set, or the total would go backwards.
    if (Object.keys(data).length !== PACKAGE_IDS.length) return null;
    try {
      localStorage.setItem(CACHE_KEY, JSON.stringify({ at: Date.now(), data }));
    } catch {
      /* ignore */
    }
    return data;
  } catch {
    return null;
  } finally {
    window.clearTimeout(timer);
  }
}

function apply(raw: Record<string, Live>) {
  // Package ids are case-insensitive on NuGet; key everything lower-case.
  const data: Record<string, Live> = Object.fromEntries(
    Object.entries(raw).map(([k, v]) => [k.toLowerCase(), v]),
  );
  const total = Object.values(data).reduce((sum, p) => sum + p.downloads, 0);
  const set = (el: Element, text: string) => {
    if (el.textContent !== text) el.textContent = text;
  };

  document.querySelectorAll<HTMLElement>("[data-nuget]").forEach((el) => {
    const live = data[el.dataset.nuget!.toLowerCase()];
    if (live) set(el, formatCount(live.downloads));
  });
  document.querySelectorAll<HTMLElement>("[data-nuget-version]").forEach((el) => {
    const live = data[el.dataset.nugetVersion!.toLowerCase()];
    if (live) set(el, `v${live.version}`);
  });
  document
    .querySelectorAll("[data-nuget-total]")
    .forEach((el) => set(el, formatCount(total)));
  document
    .querySelectorAll("[data-nuget-total-k]")
    .forEach((el) => set(el, formatThousandsPlus(total)));

  document.querySelectorAll<HTMLElement>("[data-nuget-share]").forEach((el) => {
    const live = data[el.dataset.nugetShare!.toLowerCase()];
    if (live && total) el.style.setProperty("--share", `${((live.downloads / total) * 100).toFixed(2)}%`);
  });
  document.querySelectorAll<HTMLElement>("[data-nuget-pct]").forEach((el) => {
    const live = data[el.dataset.nugetPct!.toLowerCase()];
    if (live && total) set(el, `${((live.downloads / total) * 100).toFixed(1)}%`);
  });

  const bars = [...document.querySelectorAll<HTMLElement>("[data-nuget-bar]")];
  const max = Math.max(1, ...bars.map((b) => data[b.dataset.nugetBar!.toLowerCase()]?.downloads ?? 0));
  bars.forEach((b) => {
    const live = data[b.dataset.nugetBar!.toLowerCase()];
    if (live) b.style.setProperty("--w", `${((live.downloads / max) * 100).toFixed(1)}%`);
  });

  // Keep ranked lists (the download board) in live order.
  const lists = new Set(bars.map((b) => b.closest("li")?.parentElement).filter(Boolean));
  lists.forEach((list) => {
    const rows = [...list!.children] as HTMLElement[];
    const count = (row: HTMLElement) => {
      const id = row.querySelector<HTMLElement>("[data-nuget-bar]")?.dataset.nugetBar;
      return id ? data[id.toLowerCase()]?.downloads ?? 0 : 0;
    };
    rows.sort((a, b) => count(b) - count(a)).forEach((row) => list!.append(row));
  });
}

if (document.querySelector("[data-nuget], [data-nuget-total], [data-nuget-total-k]")) {
  load().then((data) => data && apply(data));
}
