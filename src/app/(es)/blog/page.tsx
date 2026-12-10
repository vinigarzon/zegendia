import { BlogIndexPage } from "@/components/pages/blog-index-page";
import { buildMetadata } from "@/lib/seo";

export default function Page() {
  return <BlogIndexPage locale="es" />;
}

export function generateMetadata() {
  return buildMetadata({
    description:
      "Ideas y guías de Zegendia para diseñar programas de lealtad, incentivos y entrega de premios que funcionen en Latinoamérica.",
    locale: "es",
    path: "/blog",
    title: "Blog de lealtad e incentivos | Zegendia"
  });
}
