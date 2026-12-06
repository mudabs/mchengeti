import "@fontsource-variable/dm-sans/wght.css";
import "@fontsource/barlow-condensed/latin-700.css";
import "@fontsource/barlow-condensed/latin-700-italic.css";
import "@fontsource/ibm-plex-mono/latin-400.css";
import "./globals.css";

export const metadata = {
  title: "Mchengeti Security Services | Zvishavane, Zimbabwe",
  description:
    "Guarding, rapid response, alarm monitoring and CCTV in Zvishavane, Zimbabwe. Contact Mchengeti’s 24-hour control room in Mandava.",
  icons: { icon: "/favicon.ico" },
};
export const viewport = { themeColor: "#fbfaf5", colorScheme: "light" };

export default function Layout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
