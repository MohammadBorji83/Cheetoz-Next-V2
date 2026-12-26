import "../styles.css";
export const metadata = {
  title: "چی‌توز | یه گاز، یه آتیش!",
  description: "فلفلی، نمکی یا سرکه‌نمکی؟ طعم خودت رو پیدا کن. بازطراحی مفهومی و غیررسمی چی‌توز.",
  icons: {icon: "/icon.svg"},
};
export default function Layout({children}: {children: React.ReactNode}) {
  return <html lang="fa" dir="rtl"><head>
    <link rel="preload" href="/fonts/lalezar-400.woff2" as="font" type="font/woff2" crossOrigin="anonymous" />
  </head><body>{children}</body></html>;
}
