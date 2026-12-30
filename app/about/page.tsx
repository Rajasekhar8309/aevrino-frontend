import InfoPage from "../../components/info-page";

export const metadata = {
  title: "About Aevrino | US Vehicle Research",
  description: "Learn how Aevrino helps US shoppers compare vehicles, prices and specifications.",
  alternates: { canonical: "https://aevrino.com/about" },
};

export default function About() {
  return <InfoPage title="About Aevrino">
    <p>Aevrino helps people in the United States choose their next vehicle. Explore cars, SUVs, trucks, vans and motorcycles by make, model and year.</p>
    <h2>Compare your options</h2>
    <p>Start with the <a href="/vehicles">vehicle catalog</a> or <a href="/sitemap">browse by make</a>. Check starting prices, compare trims and see how features vary between model years. Where available, reviews and photos give you a closer look.</p>
    <p>Starting MSRP is a reference price. Ask a dealer for local availability and the total price of a specific vehicle.</p>
    <h2>Help us improve</h2>
    <p>If a specification looks wrong or a model is missing, <a href="/contact">contact Aevrino</a> with the model year and page link.</p>
  </InfoPage>;
}
