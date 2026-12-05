import "./globals.css";

const siteDescription =
  "Dr. Geoffrey Vaz is an MD dermatologist in Mumbai with 20 years of experience and a trainer to 500+ doctors, offering injectables, lasers and medical dermatology.";

export const metadata = {
  title: {
    default: "Dr. Geoffrey Vaz | MD Dermatologist & Aesthetic Medicine, Mumbai",
    template: "%s | Dr. Geoffrey Vaz",
  },
  description: siteDescription,
  openGraph: {
    title: "Dr. Geoffrey Vaz | MD Dermatologist & Aesthetic Medicine, Mumbai",
    description: siteDescription,
    siteName: "Dr. Geoffrey Vaz",
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({ children }) {
  return <html lang="en"><body>{children}</body></html>;
}