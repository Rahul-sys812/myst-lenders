import type { MetadataRoute } from "next";
import { SITE_NAME } from "@/lib/seo";

export const dynamic = "force-static";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${SITE_NAME} – RBI-Registered Loan & Lender Discovery Platform`,
    short_name: SITE_NAME,
    description:
      "Compare 38+ RBI-registered Scheduled Commercial Banks and NBFCs using soft credit eligibility checks.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#156330",
    icons: [
      {
        src: "/icon.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/apple-icon.png",
        sizes: "180x180",
        type: "image/png",
      },
    ],
  };
}
