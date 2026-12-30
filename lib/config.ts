export const BRAND = "VINTAGE 3ACHA9A";

const vercelHost = process.env.NEXT_PUBLIC_VERCEL_PROJECT_PRODUCTION_URL;

export const config = {
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "212687807306").replace(/\D/g, ""),
  siteUrl: (process.env.NEXT_PUBLIC_SITE_URL || (vercelHost ? `https://${vercelHost}` : "http://localhost:3000")).replace(/\/+$/, ""),
  instagramUrl: process.env.NEXT_PUBLIC_INSTAGRAM_URL || "",
  // Test mode only: shows the fictional sample pieces. Never enable on the live store.
  showSamples: process.env.NEXT_PUBLIC_SHOW_SAMPLES === "true",
};
