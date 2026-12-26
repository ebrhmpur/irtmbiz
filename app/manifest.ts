import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    id: "/",
    name: "بازرگانی ایران و ترکمنستان | IRTMBIZ",
    short_name: "IRTMBIZ",
    description:
      "اولین شرکت تخصصی بازرگانی ایران و ترکمنستان - منطقه آزاد اینچه برون",
    start_url: "/",
    scope: "/",
    display: "standalone",
    display_override: ["standalone"],
    background_color: "#FFFFFF",
    theme_color: "#117A37",
    icons: [
      {
        src: "/assets/aistudio/image_1_7dee601f.png",
        sizes: "192x192",
        type: "image/png",
        purpose: "any",
      },
      {
        src: "/assets/aistudio/image_1_7dee601f.png",
        sizes: "512x512",
        type: "image/png",
        purpose: "any",
      },
    ],
  };
}