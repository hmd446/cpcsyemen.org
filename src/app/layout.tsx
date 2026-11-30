import type { Metadata, Viewport } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: {
    template: "%s | مركز دراسات السلام والمُناخ (CPCS)",
    default: "المنصة الرقمية لرصد وتوثيق العنف الرقمي ضد النساء",
  },
  description:
    "منصة رقمية مترابطة للرصد والتوثيق والتحليل، وخريطة تفاعلية لعرض البيانات المتعلقة بالعنف الرقمي والعنف القائم على النوع الاجتماعي الموجه ضد النساء في اليمن.",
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
      </head>
      <body className="font-sans antialiased">
        {children}
      </body>
    </html>
  );
}
