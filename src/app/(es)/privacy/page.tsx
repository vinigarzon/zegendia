import { PrivacyPage } from "@/components/pages/privacy-page";
import { PRIVACY } from "@/content/privacy";
import { buildMetadata } from "@/lib/seo";

export default function Page() {
  return <PrivacyPage locale="es" />;
}

export function generateMetadata() {
  return buildMetadata({
    description: PRIVACY.es.description,
    locale: "es",
    path: "/privacy",
    title: `${PRIVACY.es.title} | Zegendia`
  });
}
