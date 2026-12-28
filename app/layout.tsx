import type { Metadata } from "next";
import Script from "next/script";
import "./homepage.css";
import "./auth.css";
import "./vehicle-overview.css";
import "./expert-rating.css";
import "./vehicle-search.css";

export const metadata: Metadata = {
  title: "Aevrino — Find your next drive",
  description: "Discover your next car, plus the services and care that keep you moving. Aevrino brings your automotive life together.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <noscript>
          <iframe
            src="https://www.googletagmanager.com/ns.html?id=GTM-T7TB8SJZ"
            height="0"
            width="0"
            style={{ display: "none", visibility: "hidden" }}
            title="Google Tag Manager"
          />
        </noscript>
        <Script id="google-tag-manager" strategy="beforeInteractive">
          {`(function(w,d,s,l,i){w[l]=w[l]||[];w[l].push({'gtm.start':
new Date().getTime(),event:'gtm.js'});var f=d.getElementsByTagName(s)[0],
j=d.createElement(s),dl=l!='dataLayer'?'&l='+l:'';j.async=true;j.src=
'https://www.googletagmanager.com/gtm.js?id='+i+dl;f.parentNode.insertBefore(j,f);
})(window,document,'script','dataLayer','GTM-T7TB8SJZ');`}
        </Script>
        {children}
      </body>
    </html>
  );
}
