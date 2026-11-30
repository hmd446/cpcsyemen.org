import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | مركز دراسات السلام والمُناخ (CPCS)",
    default: "المنصة الرقمية لرصد وتوثيق العنف الرقمي ضد النساء",
  },
  description:
    "منصة رقمية مترابطة للرصد والتوثيق والتحليل، وخريطة تفاعلية لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن.",
  keywords: [
    "CPCS",
    "مركز دراسات السلام والمُناخ",
    "العنف الرقمي ضد النساء",
    "رصد رقمي",
    "خريطة تفاعلية",
    "اليمن",
    "الأمن الرقمي",
    "إخفاء الهوية",
  ],
  authors: [{ name: "مركز دراسات السلام والمُناخ (CPCS)" }],
  creator: "مركز دراسات السلام والمُناخ (CPCS)",
  publisher: "مركز دراسات السلام والمُناخ (CPCS)",
  robots: "index, follow",
  openGraph: {
    type: "website",
    locale: "ar_YE",
    siteName: "مركز دراسات السلام والمُناخ (CPCS)",
    title: "المنصة الرقمية لرصد وتوثيق العنف الرقمي ضد النساء",
    description:
      "منصة رقمية مترابطة للرصد والتوثيق والتحليل، وخريطة تفاعلية لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن.",
    images: [
      {
        url: "/images/og-image.png",
        width: 1200,
        height: 630,
        alt: "CPCS - منصة الرصد الرقمي",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "المنصة الرقمية لرصد وتوثيق العنف الرقمي ضد النساء",
    description:
      "منصة رقمية مترابطة للرصد والتوثيق والتحليل، وخريطة تفاعلية لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن.",
    images: ["/images/og-image.png"],
    creator: "@cpcsyemen",
  },
  icons: {
    icon: "/favicon.ico",
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0f172a" },
  ],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="ar" dir="rtl" className="scroll-smooth">
      <head>
        <link rel="icon" href="/favicon.ico" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
      </head>
      <body className="antialiased selection:bg-cpcs-100 selection:text-cpcs-900 dark:selection:bg-cpcs-900 dark:selection:text-white">
        {children}
      </body>
    </html>
  );
}
