import InfoPage from "../../components/info-page";

export const metadata = {
  title: "Contact Aevrino",
  description: "Contact Aevrino for help with vehicle information, corrections, account issues and privacy requests.",
  alternates: { canonical: "https://aevrino.com/contact" },
};

export default function Contact() {
  return <InfoPage title="Contact Aevrino">
    <p>Email <a href="mailto:support@aevrino.com">support@aevrino.com</a> for questions, feedback or account help.</p>
    <h2>Vehicle corrections</h2>
    <p>Include the page link, make, model, year and trim. Tell us which detail needs review and include a source if you have one.</p>
    <h2>Account and privacy requests</h2>
    <p>Use your account email if possible. Please leave out passwords and identity documents. See our <a href="/privacy-policy#rights">Privacy Policy</a> for instructions on requesting access, corrections or deletion.</p>
  </InfoPage>;
}
