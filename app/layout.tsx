
import type { Metadata, Viewport } from "next";
import { Bricolage_Grotesque, Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-sans",
});

const bricolage = Bricolage_Grotesque({
  subsets: ["latin"],
  weight: ["500", "600"],
  variable: "--font-display",
});

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["500", "600"],
  style: ["normal", "italic"],
  variable: "--font-editorial",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://optimusmedicalservices.com"),
  title: {
    default: "Optimus Medical Services | Claims Verification & Investigation",
    template: "%s | Optimus Medical Services",
  },
  description:
    "Established in 2016, Optimus Medical Services specializes in health insurance medical claim investigations, claims verification and investigation services. Serving the health insurance sector with integrity, accuracy, compliance and protection.",
  keywords: [
    "Optimus Medical Services",
    "Health Insurance Claims Investigation",
    "Medical Claims Verification",
    "Cashless Claims Verification",
    "Reimbursement Claims",
    "Retail Policy Verification",
    "Group Policy Verification",
    "Personal Accident Claims",
    "Critical Illness Claims",
    "SME Verification",
    "Insurance Investigation Services",
    "Medical Bill Verification",
    "Kerala",
    "India",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title: "Optimus Medical Services | Your Trusted Partner in Claims Verification",
    description:
      "Investigating. Protecting. Delivering Truth. Professional health insurance medical claim investigation and verification services.",
    url: "https://optimusmedicalservices.com",
    siteName: "Optimus Medical Services",
    locale: "en_IN",
    type: "website",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Optimus Medical Services",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Optimus Medical Services",
    description:
      "Your Trusted Partner in Claims Verification.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#102B3F",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${jakarta.variable} ${bricolage.variable} ${cormorant.variable}`}
    >
      <body>{children}</body>
    </html>
  );
}
