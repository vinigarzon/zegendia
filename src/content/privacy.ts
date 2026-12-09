/**
 * Privacy policy of zegendia.com (December 9, 2026). It describes what the site does today;
 * when what is stored or which provider is used changes, change it here along with the date.
 * Pending: review by a lawyer.
 *
 * In the texts, **this** is bold, `this` is code and [text](url) is a link.
 */
import type { Locale } from "@/lib/types";

export type PrivacyBlock = { p: string } | { ul: string[] };
export type PrivacyDoc = {
  title: string;
  description: string;
  updated: string;
  sections: Array<{ id?: string; title: string; blocks: PrivacyBlock[] }>;
};

const MAIL = "[info@zegendia.com](mailto:info@zegendia.com)";

export const PRIVACY: Record<Locale, PrivacyDoc> = {
  es: {
    title: "Política de privacidad",
    description: "Qué datos recolecta zegendia.com, para qué, quién nos ayuda a procesarlos y cómo cambiar tu decisión sobre las cookies.",
    updated: "Última actualización: 9 de diciembre de 2026",
    sections: [
      {
        title: "1. Quiénes somos",
        blocks: [
          { p: "Zegendia diseña y opera programas de lealtad, incentivos y entrega de premios en Latinoamérica. Esta política cubre el sitio zegendia.com. Nuestros productos tienen la suya: [PuntosPlus](https://puntosplus.com/privacidad) y [Oh My Rewards](https://ohmyrewards.com/es/privacidad)." }
        ]
      },
      {
        title: "2. Datos que recolectamos",
        blocks: [
          {
            ul: [
              "**Formulario de contacto**: nombre, empresa, correo, país, teléfono si lo das, tipo y tamaño de tu empresa, a quién quieres fidelizar, tu mensaje y el idioma que prefieres.",
              "**Conversación con Zendi**, el asistente del sitio: lo que escribes en el chat y las respuestas, la página desde la que escribes, el sitio del que venías y las etiquetas de campaña del enlace por el que llegaste. Si en el chat nos dejas tus datos de contacto, los guardamos como una consulta.",
              "**Datos técnicos**: los datos básicos de tu conexión y tu navegador, para mantener seguro el sitio y distinguir a una persona de un programa automático en los formularios. En el chat guardamos una huella cifrada de tu dirección de conexión, no la dirección misma, para evitar abusos."
            ]
          }
        ]
      },
      {
        title: "3. Para qué los usamos",
        blocks: [
          { ul: ["Para responder tu consulta y recomendarte por dónde empezar.", "Para mejorar las respuestas del asistente y el contenido del sitio.", "Para proteger el sitio contra el mal uso."] },
          { p: "No vendemos datos personales." }
        ]
      },
      {
        title: "4. Quién nos ayuda a procesarlos",
        blocks: [
          {
            ul: [
              "**Netlify**: alojamiento del sitio y almacenamiento de las consultas y de las conversaciones del chat. También nos indica el país de tu conexión para elegir el idioma de tu primera visita.",
              "**Resend**: envío de correos (el aviso de tu consulta a nuestro equipo y la respuesta que recibes).",
              "**Cloudflare**: nombres de dominio, protección del sitio y Turnstile, la comprobación automática que distingue a una persona de un programa en los formularios. Para hacerlo, Cloudflare procesa datos técnicos de tu navegador y tu conexión según su [política de privacidad de Turnstile](https://www.cloudflare.com/turnstile-privacy-policy/).",
              "**OpenAI**: el asistente Zendi usa sus modelos para redactar respuestas; para eso le enviamos lo que escribes en el chat.",
              "**Google**: Google Analytics, la medición de visitas descrita en la sección 5, solo si la aceptas."
            ]
          },
          { p: "Cada uno tiene su propia política de privacidad." }
        ]
      },
      {
        id: "cookies",
        title: "5. Cookies y almacenamiento en tu navegador",
        blocks: [
          { p: "**Idioma.** El sitio está en español e inglés. Guardamos el idioma que eliges en una cookie propia, `zegendia_locale`, durante un año." },
          { p: "**Chat.** Para que Zendi recuerde la conversación mientras navegas, guardamos un identificador de sesión en el almacenamiento de tu navegador." },
          { p: "**Google Analytics, solo si lo aceptas.** Te preguntamos si aceptas cookies de medición. Si aceptas, tu navegador carga Google Analytics, que guarda cookies propias de zegendia.com (`_ga` y parecidas, hasta dos años) y le envía a Google las páginas que ves, de dónde llegaste, el país y la ciudad aproximados de tu conexión, tu tipo de dispositivo y si enviaste el formulario de contacto o reprodujiste un video. Lo usamos para saber cuántas personas nos visitan y qué páginas sirven. No le mandamos a Google tu nombre, tu correo ni tu teléfono, y no lo usamos para publicidad. Google trata esos datos según su [política de privacidad](https://policies.google.com/privacy)." },
          { p: "Si rechazas, no cargamos nada de Google y el sitio funciona igual. Guardamos tu decisión en una cookie propia, `zeg_consent`, durante 180 días. Puedes cambiarla cuando quieras desde «Cookies», al pie de cada página." }
        ]
      },
      {
        title: "6. Cuánto tiempo los guardamos y tus derechos",
        blocks: [
          { p: "Guardamos las consultas y las conversaciones mientras sirvan para atenderte y para mejorar el servicio. Puedes pedirnos ver, corregir o eliminar tus datos en cualquier momento." }
        ]
      },
      { title: "7. Contacto", blocks: [{ p: `Para ejercer tus derechos o reportar un incidente: ${MAIL}.` }] }
    ]
  },
  en: {
    title: "Privacy policy",
    description: "What zegendia.com collects, why, who helps us process it, and how to change your cookie choice.",
    updated: "Last updated: December 9, 2026",
    sections: [
      {
        title: "1. Who we are",
        blocks: [
          { p: "Zegendia designs and runs loyalty, incentive and reward delivery programs in Latin America. This policy covers the zegendia.com site. Our products have their own: [PuntosPlus](https://puntosplus.com/en/privacy) and [Oh My Rewards](https://ohmyrewards.com/privacy)." }
        ]
      },
      {
        title: "2. Data we collect",
        blocks: [
          {
            ul: [
              "**Contact form**: name, company, email, country, phone if you give it, your company's type and size, who you want to engage, your message and the language you prefer.",
              "**Conversation with Zendi**, the site's assistant: what you write in the chat and the replies, the page you write from, the site you came from and the campaign tags of the link that brought you. If you leave your contact details in the chat, we store them as an inquiry.",
              "**Technical data**: basic details of your connection and browser, used to keep the site secure and to tell a person from an automated program in forms. In the chat we store an encrypted fingerprint of your connection address, not the address itself, to prevent abuse."
            ]
          }
        ]
      },
      {
        title: "3. How we use it",
        blocks: [
          { ul: ["To answer your inquiry and recommend where to start.", "To improve the assistant's answers and the site's content.", "To protect the site against misuse."] },
          { p: "We do not sell personal data." }
        ]
      },
      {
        title: "4. Who helps us process it",
        blocks: [
          {
            ul: [
              "**Netlify**: hosting of the site and storage of inquiries and chat conversations. It also tells us the country of your connection so we can choose the language of your first visit.",
              "**Resend**: sending email (the notice of your inquiry to our team and the reply you receive).",
              "**Cloudflare**: domain names, site protection and Turnstile, the automatic check that tells a person from a program in forms. To do so, Cloudflare processes technical data from your browser and connection under its [Turnstile privacy policy](https://www.cloudflare.com/turnstile-privacy-policy/).",
              "**OpenAI**: the Zendi assistant uses its models to write replies; for that we send it what you write in the chat.",
              "**Google**: Google Analytics, the visit measurement described in section 5, only if you accept it."
            ]
          },
          { p: "Each one has its own privacy policy." }
        ]
      },
      {
        id: "cookies",
        title: "5. Cookies and storage in your browser",
        blocks: [
          { p: "**Language.** The site is in Spanish and English. We keep the language you choose in our own cookie, `zegendia_locale`, for one year." },
          { p: "**Chat.** So that Zendi remembers the conversation while you browse, we keep a session identifier in your browser's storage." },
          { p: "**Google Analytics, only if you accept it.** We ask whether you accept measurement cookies. If you accept, your browser loads Google Analytics, which stores first-party cookies on zegendia.com (`_ga` and similar, for up to two years) and sends Google the pages you view, where you came from, the approximate country and city of your connection, your device type, and whether you sent the contact form or played a video. We use it to know how many people visit us and which pages are useful. We do not send Google your name, email or phone, and we do not use it for advertising. Google handles that data under its [privacy policy](https://policies.google.com/privacy)." },
          { p: "If you decline, we load nothing from Google and the site works the same. We store your choice in our own cookie, `zeg_consent`, for 180 days. You can change it anytime from «Cookies» at the bottom of every page." }
        ]
      },
      {
        title: "6. How long we keep it, and your rights",
        blocks: [
          { p: "We keep inquiries and conversations while they are useful to help you and to improve the service. You can ask us to see, correct or delete your data at any time." }
        ]
      },
      { title: "7. Contact", blocks: [{ p: `To exercise your rights or report an incident: ${MAIL}.` }] }
    ]
  }
};
