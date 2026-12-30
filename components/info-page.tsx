import SiteHeader from "./site-header";
import SiteFooter from "./site-footer";
import "./info-page.css";

export default function InfoPage({ title, children }: { title: string; children: React.ReactNode }) {
  return <>
    <SiteHeader />
    <main className="aevrino-info">
      <a href="/">← Home</a>
      <h1>{title}</h1>
      {children}
    </main>
    <SiteFooter />
  </>;
}
