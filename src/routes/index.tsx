import { createFileRoute } from "@tanstack/react-router";
import { WeddingInvitation } from "@/components/wedding/invitation";
import { wedding } from "@/lib/wedding-config";

// The home route ships no og:image, so serve-time hosting can inject the
// project's social preview (explicit og:image or latest screenshot).
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: `${wedding.names} | The Wedding Invitation · ${wedding.dateLabel}` },
      { name: "description", content: `Two hearts, one beautiful destiny. You are lovingly invited to celebrate ${wedding.names}'s wedding on ${wedding.dateLabel} at ${wedding.venue}.` },
      { property: "og:title", content: `${wedding.names} — You're Invited` },
      { property: "og:description", content: `Join us for our beautiful beginning on ${wedding.dateLabel}. With love and duas, ${wedding.names}.` },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

// IMPORTANT: Replace this placeholder. See ./README.md for routing conventions.
function Index() {
  return <WeddingInvitation />;
}
