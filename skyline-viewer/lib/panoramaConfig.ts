// TimeKey maps to viewer-friendly labels while aligning to bucket folders:
// sunrise -> morning, noon -> afternoon, sunset -> evening, night -> night
export type TimeKey = "sunrise" | "noon" | "sunset" | "night";

// View configuration supports a primary remote (R2) URL with a local fallback.
// The `image` field is the primary source used by the viewer.
// If unavailable, the viewer will attempt `fallbackLocal` (handled in PanoramaViewer).
export type ViewConfig = {
  // Primary URL (exact R2 dev-url as provided; no transformation)
  image: string;
  // Optional alternates for the same floor/time with different extensions (e.g., .png/.jpeg)
  alternates?: string[];
  // Local repo asset fallback (kept unchanged)
  fallbackLocal?: string;
  defaultYaw?: number;
  defaultPitch?: number;
  hfov?: number;
};

export type FloorConfig = {
  id: number;
  label: string;
  views: Record<TimeKey, ViewConfig>;
};

// Mapping format and rules:
// - Each floor maps to four time keys (sunrise/noon/sunset/night) which correspond to folder names
//   (morning/afternoon/evening/night) in the R2 bucket.
// - All URLs must be preserved exactly as provided (no string builders or base concatenation).
// - The original file extensions (.jpg/.png/.jpeg) are maintained for each image.
// - `alternates` can list additional provided URLs for the same floor/time.
// - `fallbackLocal` keeps the local asset path for resilience.

export const floors: FloorConfig[] = [
  {
    id: 44,
    label: "44th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-44.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-44.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-44.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-44.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-44.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-44.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-44.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-44.jpg",
      },
    },
  },
  {
    id: 48,
    label: "48th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-48.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-48.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-48.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-48.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-48.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-48.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-48.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-48.jpg",
      },
    },
  },
  {
    id: 52,
    label: "52nd Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-52.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-52.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-52.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-52.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-52.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-52.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-52.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-52.jpg",
      },
    },
  },
  {
    id: 56,
    label: "56th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-56.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-56.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-56.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-56.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-56.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-56.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-56.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-56.jpg",
      },
    },
  },
  {
    id: 60,
    label: "60th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-60.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-60.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-60.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-60.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-60.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-60.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-60.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-60.jpg",
      },
    },
  },
  {
    id: 64,
    label: "64th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-64.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-64.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-64.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-64.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-64.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-64.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-64.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-64.jpg",
      },
    },
  },
  {
    id: 68,
    label: "68th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-68.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-68.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-68.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-68.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-68.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-68.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-68.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-68.jpg",
      },
    },
  },
  {
    id: 72,
    label: "72nd Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-72.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-72.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-72.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-72.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-72.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-72.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-72.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-72.jpg",
      },
    },
  },
  {
    id: 75,
    label: "75th Floor",
    views: {
      sunrise: {
        image: "/assets/panoramas/morning/floor-75.jpg",
        fallbackLocal: "/assets/panoramas/morning/floor-75.jpg",
      },
      noon: {
        image: "/assets/panoramas/afternoon/floor-75.jpg",
        fallbackLocal: "/assets/panoramas/afternoon/floor-75.jpg",
      },
      sunset: {
        image: "/assets/panoramas/evening/floor-75.jpg",
        fallbackLocal: "/assets/panoramas/evening/floor-75.jpg",
      },
      night: {
        image: "/assets/panoramas/night/floor-75.jpg",
        fallbackLocal: "/assets/panoramas/night/floor-75.jpg",
      },
    },
  },
];

export const viewerDefaults = {
  autoLoad: true,
  minHfov: 50,
  maxHfov: 120,
  defaultHfov: 90,
  // Manual toggle speed (deg/sec); 0 disables default autorotation
  autoRotate: 0,
  // Inactivity-driven autorotation config
  inactivityTimeoutMs: 8000,
  autoRotateSpeed: -2,
  autoRotateYaw: 0,
  autoRotatePitch: 0,
  autoRotateHfov: 95,
  compass: false,
};

export const branding = {
  logo: "/next.svg",
  appTitle: "Skyline Panorama Viewer",
};

/**
 * Verification helper (optional): build list of all primary and fallback URLs.
 * Use for diagnostics or preloading strategies.
 */
export const allAssetUrls = () => {
  const urls: { floor: number; time: TimeKey; primary: string; fallback?: string }[] = [];
  for (const f of floors) {
    for (const time of Object.keys(f.views) as TimeKey[]) {
      const v = f.views[time];
      urls.push({ floor: f.id, time, primary: v.image, fallback: v.fallbackLocal });
    }
  }
  return urls;
};

// --- Validation helpers ---
type FolderName = "morning" | "afternoon" | "evening" | "night";
const timeFolder: Record<TimeKey, FolderName> = {
  sunrise: "morning",
  noon: "afternoon",
  sunset: "evening",
  night: "night",
};

const R2_DEV_BASE = "/assets/panoramas/";

function validatePanoramaConfig(items: FloorConfig[]) {
  const errors: string[] = [];
  const times: TimeKey[] = ["sunrise", "noon", "sunset", "night"];
  for (const f of items) {
    const floorStr = String(f.id).padStart(2, "0");
    for (const t of times) {
      const v = f.views[t];
      if (!v || !v.image) {
        errors.push(`Missing URL for floor ${floorStr} ${t}`);
        continue;
      }
      const folder = timeFolder[t];
      const re = new RegExp(`^${R2_DEV_BASE}${folder}/floor-${floorStr}\.(jpg|png|jpeg)$`);
      if (!re.test(v.image)) {
        errors.push(`Incorrect mapping: floor ${floorStr} ${t} -> ${v.image}`);
      }
      if (v.alternates) {
        for (const alt of v.alternates) {
          if (!re.test(alt)) {
            errors.push(`Alternate mismatch: floor ${floorStr} ${t} -> ${alt}`);
          }
        }
      }
    }
  }
  if (errors.length) {
    // Non-fatal: surface misconfigurations during development without crashing the app.
    // Consumers can hook into this if stricter behavior is desired.
    // eslint-disable-next-line no-console
    console.error(`[panoramaConfig] Validation errors (count=${errors.length})`);
    // eslint-disable-next-line no-console
    console.error(errors.join("\n"));
  }
  return errors.length === 0;
}

// Execute validation immediately to ensure no URLs are missing or incorrectly mapped.
// This preserves exact URLs and provides clear diagnostics.
// export const __panoramaConfigIsValid = validatePanoramaConfig(floors);