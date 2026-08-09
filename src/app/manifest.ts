import type { MetadataRoute } from "next";
import { company } from "@/data/site-content";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${company.name} — Creative Studio`,
    short_name: company.name,
    description: company.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f5f3ee",
    theme_color: "#151515",
    icons: [
      {
        src: "/favicon.ico",
        sizes: "any",
        type: "image/x-icon",
      },
    ],
  };
}
