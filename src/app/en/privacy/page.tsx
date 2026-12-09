import { PrivacyPage } from "@/components/pages/privacy-page";
import { PRIVACY } from "@/content/privacy";
import { buildMetadata } from "@/lib/seo";

export default function Page() {
  return <PrivacyPage locale="en" />;
}

export function generateMetadata() {
  return buildMetadata({
    description: PRIVACY.en.description,
    locale: "en",
    path: "/en/privacy",
    title: `${PRIVACY.en.title} | Zegendia`
  });
}
