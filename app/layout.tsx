import type { Metadata } from "next";
import GoogleAnalytics from "../components/google-analytics";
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
        <GoogleAnalytics />
        {children}
      </body>
    </html>
  );
}
