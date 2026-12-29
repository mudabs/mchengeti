import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource-variable/source-serif-4/wght.css";
import "./globals.css";

export const metadata = {
  title: "Mchengeti Security Services",
  description:
    "Guarding, rapid response, alarm monitoring and CCTV in Zvishavane, Zimbabwe. Contact Mchengeti’s 24-hour control room on Masvingo Road, Mandava.",
  icons: { icon: "/favicon.ico" },
};
export const viewport = { themeColor: "#ffffff", colorScheme: "light" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
