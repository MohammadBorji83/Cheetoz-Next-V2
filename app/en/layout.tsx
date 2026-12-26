import "../styles.css";
export const metadata = {
  title: "Cheetoz | One bite. All fire!",
  description: "Chili, classic salt or salt & vinegar? Explore the Cheetoz lineup in this independent redesign concept.",
  icons: {icon: "/icon.svg"},
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="en" dir="ltr"><head>
    <link rel="preload" href="/fonts/anton-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </head><body>{children}</body></html>;
}
