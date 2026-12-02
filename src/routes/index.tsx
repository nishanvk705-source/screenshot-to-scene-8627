import { createFileRoute } from "@tanstack/react-router";
import { WeddingInvitation } from "@/components/wedding/invitation";
import { wedding } from "@/lib/wedding-config";

export const Route = createFileRoute("/")({
  head: () => {
    const url = "https://screenshot-to-scene-8627.lovable.app";
    const image = `${url}/og-image.jpg`;
    const title = `${wedding.names} — Wedding Invitation`;
    const description = `Two souls, two stories, one beautiful beginning. With the blessings of Allah, you are warmly invited to celebrate the wedding of ${wedding.names} on ${wedding.weekday}, ${wedding.dateLabel} at ${wedding.venue}.`;
    return {
      meta: [
        { title },
        { name: "description", content: description },
        { property: "og:title", content: title },
        { property: "og:description", content: description },
        { property: "og:type", content: "website" },
        { property: "og:url", content: `${url}/` },
        { property: "og:image", content: image },
        { property: "og:image:width", content: "1200" },
        { property: "og:image:height", content: "630" },
        { property: "og:image:type", content: "image/jpeg" },
        { name: "twitter:card", content: "summary_large_image" },
        { name: "twitter:title", content: title },
        { name: "twitter:description", content: description },
        { name: "twitter:image", content: image },
      ],
      links: [{ rel: "canonical", href: `${url}/` }],
    };
  },
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <WeddingInvitation />;
}
