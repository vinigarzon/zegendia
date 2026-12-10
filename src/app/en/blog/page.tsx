import { BlogIndexPage } from "@/components/pages/blog-index-page";
import { buildMetadata } from "@/lib/seo";

export default function Page() {
  return <BlogIndexPage locale="en" />;
}

export function generateMetadata() {
  return buildMetadata({
    description:
      "Ideas and guides from Zegendia for designing loyalty, incentive and reward delivery programs that work in Latin America.",
    locale: "en",
    path: "/en/blog",
    title: "Loyalty and incentives blog | Zegendia"
  });
}
