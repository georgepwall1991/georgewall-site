/**
 * Build-time NuGet adoption data.
 *
 * The public search API is queried during a build, with a committed fallback so
 * an outage or rate limit can never stop the portfolio deploying. The fallback
 * values were refreshed on 22 December 2026. The browser then refreshes the
 * figures live (src/scripts/nuget-live.ts), so they stay current between deploys.
 */

export interface NuGetPackage {
  id: string;
  version: string;
  totalDownloads: number;
  url: string;
}

export const PACKAGE_IDS = [
  'LinqContraband',
  'DependencyInjection.Lifetime.Analyzers',
  'CancelCop.Analyzer',
  'AutoMapperAnalyzer.Analyzers',
  'ConfigContraband',
  'ConfigContraband.Tool',
  'CPMigrate',
  'HttpClient.Resilience.Analyzers',
  'NotifyGen',
  'LinqContraband.Scan',
  'DependencyInjection.Lifetime.Analyzers.Scan',
  'HttpClient.Resilience.Analyzers.Scan',
] as const;

export type PackageId = (typeof PACKAGE_IDS)[number];

export const NUGET_FALLBACK: Record<PackageId, NuGetPackage> = {
  LinqContraband: {
    id: 'LinqContraband',
    version: '5.18.0',
    totalDownloads: 126438,
    url: 'https://www.nuget.org/packages/LinqContraband',
  },
  'DependencyInjection.Lifetime.Analyzers': {
    id: 'DependencyInjection.Lifetime.Analyzers',
    version: '3.10.1',
    totalDownloads: 60228,
    url: 'https://www.nuget.org/packages/DependencyInjection.Lifetime.Analyzers',
  },
  'CancelCop.Analyzer': {
    id: 'CancelCop.Analyzer',
    version: '1.52.52',
    totalDownloads: 60682,
    url: 'https://www.nuget.org/packages/CancelCop.Analyzer',
  },
  'AutoMapperAnalyzer.Analyzers': {
    id: 'AutoMapperAnalyzer.Analyzers',
    version: '2.30.110',
    totalDownloads: 29965,
    url: 'https://www.nuget.org/packages/AutoMapperAnalyzer.Analyzers',
  },
  ConfigContraband: {
    id: 'ConfigContraband',
    version: '0.9.2',
    totalDownloads: 8447,
    url: 'https://www.nuget.org/packages/ConfigContraband',
  },
  'ConfigContraband.Tool': {
    id: 'ConfigContraband.Tool',
    version: '0.9.2',
    totalDownloads: 7435,
    url: 'https://www.nuget.org/packages/ConfigContraband.Tool',
  },
  CPMigrate: {
    id: 'CPMigrate',
    version: '4.4.0',
    totalDownloads: 26432,
    url: 'https://www.nuget.org/packages/CPMigrate',
  },
  'HttpClient.Resilience.Analyzers': {
    id: 'HttpClient.Resilience.Analyzers',
    version: '0.1.216',
    totalDownloads: 29000,
    url: 'https://www.nuget.org/packages/HttpClient.Resilience.Analyzers',
  },
  NotifyGen: {
    id: 'NotifyGen',
    version: '2.2.1',
    totalDownloads: 2678,
    url: 'https://www.nuget.org/packages/NotifyGen',
  },
  'LinqContraband.Scan': {
    id: 'LinqContraband.Scan',
    version: '5.18.0',
    totalDownloads: 1126,
    url: 'https://www.nuget.org/packages/LinqContraband.Scan',
  },
  'DependencyInjection.Lifetime.Analyzers.Scan': {
    id: 'DependencyInjection.Lifetime.Analyzers.Scan',
    version: '3.10.1',
    totalDownloads: 870,
    url: 'https://www.nuget.org/packages/DependencyInjection.Lifetime.Analyzers.Scan',
  },
  'HttpClient.Resilience.Analyzers.Scan': {
    id: 'HttpClient.Resilience.Analyzers.Scan',
    version: '0.1.216',
    totalDownloads: 586,
    url: 'https://www.nuget.org/packages/HttpClient.Resilience.Analyzers.Scan',
  },
};

interface SearchPackage {
  id?: string;
  version?: string;
  totalDownloads?: number;
}

export function totalNuGetDownloads(packages: Iterable<NuGetPackage>): number {
  return [...packages].reduce((total, pkg) => total + pkg.totalDownloads, 0);
}

async function fetchPackage(id: PackageId, signal: AbortSignal): Promise<NuGetPackage> {
  const query = encodeURIComponent(`packageid:${id}`);
  const response = await fetch(
    `https://azuresearch-usnc.nuget.org/query?q=${query}&prerelease=true&take=5`,
    { signal, headers: { Accept: 'application/json' } },
  );
  if (!response.ok) throw new Error(`NuGet ${response.status}`);

  const payload = (await response.json()) as { data?: SearchPackage[] };
  const hit = payload.data?.find((pkg) => pkg.id?.toLowerCase() === id.toLowerCase());
  if (!hit?.id || !hit.version || !Number.isFinite(hit.totalDownloads)) {
    throw new Error(`NuGet package ${id} missing from response`);
  }

  return {
    id: hit.id,
    version: hit.version,
    totalDownloads: hit.totalDownloads!,
    url: `https://www.nuget.org/packages/${encodeURIComponent(hit.id)}`,
  };
}

let packageSnapshot: Promise<Record<PackageId, NuGetPackage>> | undefined;

async function loadNuGetPackages(timeoutMs: number): Promise<Record<PackageId, NuGetPackage>> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), timeoutMs);
  try {
    const results = await Promise.allSettled(
      PACKAGE_IDS.map((id) => fetchPackage(id, controller.signal)),
    );
    return Object.fromEntries(
      PACKAGE_IDS.map((id, index) => {
        const result = results[index];
        return [id, result.status === 'fulfilled' ? result.value : NUGET_FALLBACK[id]];
      }),
    ) as Record<PackageId, NuGetPackage>;
  } finally {
    clearTimeout(timer);
  }
}

/** Reuse one request set across every static route generated in the same build. */
export function getNuGetPackages(timeoutMs = 5000): Promise<Record<PackageId, NuGetPackage>> {
  packageSnapshot ??= loadNuGetPackages(timeoutMs);
  return packageSnapshot;
}
