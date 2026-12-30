import type { Metadata } from "next";
import SiteHeader from "../../components/site-header";
import SiteFooter from "../../components/site-footer";
import "./privacy-policy.css";

export const metadata: Metadata = {
  title: "Privacy Policy | Aevrino",
  description: "How Aevrino handles accounts, vehicle searches and analytics, and how to make a privacy request.",
  alternates: { canonical: "https://aevrino.com/privacy-policy" },
};

const email = <a href="mailto:support@aevrino.com?subject=Privacy%20request">support@aevrino.com</a>;

const sections = [
  {
    id: "introduction", title: "Introduction",
    body: <p>Aevrino helps people research vehicles in the United States, compare models and read reviews. This policy covers aevrino.com, including visits without an account. You can browse vehicles without signing in.</p>,
  },
  {
    id: "information", title: "Information we collect",
    body: <>
      <p><strong>Account details.</strong> When you register, we collect your name, email address and password. We create an account ID and a sign-in token. Registration does not require a phone number.</p>
      <p><strong>Searches and messages.</strong> We receive your vehicle searches and filters. If you email us, we receive your address, message and any details you include, such as a phone number or vehicle photos.</p>
      <p><strong>Browsing activity.</strong> Our servers and hosting provider process your IP address, browser information, requested URL and request time. Analytics may record device identifiers, approximate location, referral source, page views and interactions.</p>
    </>,
  },
  {
    id: "uses", title: "How we use your information",
    body: <>
      <p>We use account details to sign you in and protect your account, search terms to return matching vehicles, and messages to respond to requests. Traffic and error information helps us investigate problems, detect misuse and improve the site.</p>
      <ul>
        <li><strong>Buyers.</strong> Aevrino does not currently forward inquiries to sellers. When you contact a seller directly, they receive the message and contact details you give them.</li>
        <li><strong>Sellers and dealers.</strong> Site administrators maintain the vehicle catalog. If you email us about a listing, we use your contact details, vehicle specifications, price and photos to review and answer your inquiry. Emailing us does not automatically publish a listing.</li>
        <li><strong>Car service.</strong> The service button does not currently book appointments. If you email a service request, we receive the vehicle, location, preferred dates and contact details you include so we can reply.</li>
        <li><strong>Rentals.</strong> Aevrino does not currently take rental reservations. If we introduce rentals, we will explain what booking details are needed and who receives them before you submit a request.</li>
        <li><strong>Newsletters.</strong> The footer field does not currently submit email addresses or enroll subscribers. If subscriptions become available, we will explain how we use your email and how to unsubscribe when you sign up.</li>
      </ul>
    </>,
  },
  {
    id: "cookies", title: "Cookies and tracking technologies",
    body: <>
      <p>The <code>aevrino_session</code> cookie keeps you signed in for your browser session. Choosing “Remember me” sets it for up to 30 days. Signing out clears it. Blocking cookies may prevent sign-in.</p>
      <p>Your browser can store up to eight recent searches on this device until you remove them or newer searches replace them. Open Search and choose <strong>Clear all</strong> to remove the list. Clearing site data also removes local history and may sign you out.</p>
    </>,
  },
  {
    id: "analytics", title: "Google Analytics and advertising",
    body: <>
      <p>We use Google Tag Manager to load Google Analytics. Google receives information about visits, including page addresses, device details and events such as page views and session starts. Analytics cookies help distinguish repeat visits. We use reports to understand traffic and improve vehicle research pages.</p>
      <p>Avoid entering personal details in searches because search terms can appear in page addresses. You can manage cookies in your browser, read <a href="https://policies.google.com/technologies/partner-sites">how Google uses site data</a> or install the <a href="https://tools.google.com/dlpage/gaoptout">Google Analytics opt-out add-on</a>. If we introduce targeted advertising, we will explain the data involved and your choices before that change.</p>
    </>,
  },
  {
    id: "sharing", title: "Sharing information with third parties",
    body: <p>Hostinger processes site requests and hosts account data. Google processes the analytics information described above. Email providers process messages sent to support. We may disclose relevant information when required by law or when necessary to investigate abuse or protect users.</p>,
  },
  {
    id: "links", title: "Third-party services and external links",
    body: <p>When you follow an external link, the other site may receive your IP address, browser details and referring site. Review its privacy policy before submitting personal information. Independent dealers, sellers and service providers control information you give them directly.</p>,
  },
  {
    id: "security", title: "Data storage and security",
    body: <>
      <p>We use HTTPS for connections to our site and store passwords as one-way hashes. Our sign-in cookie is protected from direct access by browser scripts. No online service can guarantee complete security.</p>
      <p>We keep account records while needed to provide your account. Retention of support messages, logs and analytics depends on how long we need to resolve requests, investigate security issues, measure performance or meet legal obligations. Backup copies may remain until overwritten.</p>
    </>,
  },
  {
    id: "rights", title: "Your privacy rights",
    body: <>
      <p>Depending on where you live and which laws apply, you may request access to your information, a portable copy, corrections or deletion. Some US states also provide rights to opt out of targeted advertising, sales of personal data or certain profiling, and to appeal a denied request.</p>
      <p><strong>California residents.</strong> Where the <a href="https://oag.ca.gov/privacy/ccpa">California Consumer Privacy Act (CCPA), as amended by the CPRA</a>, applies, you may ask which categories and specific pieces of information we collected, their sources, why we used them and which categories of recipients received them. You may ask about disclosures, sales or sharing during the preceding 12 months.</p>
      <p>You may also request correction or deletion, opt out of sale or sharing for cross-context behavioral advertising, and limit certain uses or disclosures of sensitive information where applicable. We use login credentials to authenticate and secure accounts. You have the right to exercise applicable rights without discrimination.</p>
      <p><strong>Making a request.</strong> Email {email} with your state of residence and what you want us to do. For account requests, use the email linked to your account if possible. We may need to verify your identity for access, correction or deletion. An authorized agent may submit a request with proof of permission. To appeal where available, reply to our decision explaining why you want a review.</p>
    </>,
  },
  {
    id: "children", title: "Children’s privacy",
    body: <p>Aevrino is intended for a general audience and is not directed to children under 13. If you believe a child under 13 has provided personal information, contact us so we can investigate and remove it as appropriate. Avoid including unnecessary details about the child.</p>,
  },
  {
    id: "transfers", title: "International data transfers",
    body: <p>Our hosting, analytics and email providers may process information outside your state or country. Privacy protections in those locations may differ from those where you live. Contact us with questions about where your information is processed.</p>,
  },
  {
    id: "changes", title: "Changes to this privacy policy",
    body: <p>We will post revisions here and update the date above. If a change requires additional notice or consent, we will provide that notice or ask for consent as required.</p>,
  },
  {
    id: "contact", title: "Contact information",
    body: <p>Email Aevrino at {email} for privacy questions, requests or an accessible copy of this policy. Please do not send passwords or identity documents in your initial message.</p>,
  },
];

export default function PrivacyPolicy() {
  return (
    <>
      <SiteHeader />
      <main className="privacy-page" id="top">
        <header>
          <h1>Privacy Policy</h1>
          <p>Last updated <time dateTime="2026-12-30">December 30, 2026</time></p>
        </header>
        <div className="privacy-layout">
          <nav aria-label="Policy sections">
            <h2>On this page</h2>
            <ol>{sections.map(({ id, title }) => <li key={id}><a href={`#${id}`}>{title}</a></li>)}</ol>
          </nav>
          <article>
            {sections.map(({ id, title, body }, index) => (
              <section key={id} id={id}>
                <h2>{index + 1}. {title}</h2>
                {body}
              </section>
            ))}
            <a href="#top">Back to top ↑</a>
          </article>
        </div>
      </main>
      <SiteFooter />
    </>
  );
}
