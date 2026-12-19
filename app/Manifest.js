export default function manifest() {
  return {
    name: "NovaMarket",
    short_name: "NovaMarket",
    description: "Acheter et vendre partout dans le monde",
    start_url: "/",
    display: "standalone",
    background_color: "#2b3bff",
    theme_color: "#2b3bff",
    icons: [
      {
        src: "/icon.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
