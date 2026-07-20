import { ArrowLeft } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const EFFECTIVE_DATE = "19 July 2026";
const CONTACT_EMAIL = "privacy@slovely.app";

function LegalShell({
  title,
  intro,
  children,
}: {
  title: string;
  intro: string;
  children: React.ReactNode;
}) {
  return (
    <div className="legal-page">
      <header className="legal-nav">
        <Link className="landing-wordmark" to="/" aria-label="Slovely home">
          Slovely
        </Link>
        <Link className="legal-back" to="/">
          <ArrowLeft size={18} /> Back to Slovely
        </Link>
      </header>
      <main className="legal-main" id="main">
        <header className="legal-hero">
          <p>Effective {EFFECTIVE_DATE}</p>
          <h1>{title}</h1>
          <p>{intro}</p>
        </header>
        <article className="legal-content">{children}</article>
      </main>
      <footer className="legal-footer">
        <span className="landing-wordmark">Slovely</span>
        <nav aria-label="Legal">
          <Link to="/terms">Terms of Use</Link>
          <Link to="/privacy">Privacy Notice</Link>
        </nav>
      </footer>
    </div>
  );
}

export function TermsPage() {
  return (
    <LegalShell
      title="Terms of Use"
      intro="The rules for using Slovely's AI-assisted Slovenian practice service on the web and through Telegram."
    >
      <section>
        <h2>1. Who provides Slovely</h2>
        <p>
          Slovely is operated by the Slovely service team. You can contact us at{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>. In these terms, “Slovely”, “we”,
          and “us” refer to the operator and the service.
        </p>
      </section>
      <section>
        <h2>2. What Slovely provides</h2>
        <p>
          Slovely is a language-learning service for practising Slovenian through AI-generated
          conversations, corrections, phrase suggestions, speech transcription, and optional voice
          replies. The service is available through its web interface and Telegram integration.
        </p>
        <p>
          AI output can be inaccurate, incomplete, or unnatural. Slovely is a practice aid, not an
          accredited school, examination provider, translator, or source of legal, medical,
          financial, or other professional advice. Check important information independently.
        </p>
      </section>
      <section>
        <h2>3. Your account</h2>
        <p>
          You sign in through Google or Telegram. You must provide accurate account information,
          keep access to your provider account secure, and promptly tell us if you believe your
          Slovely account has been compromised. You are responsible for activity performed through
          your account unless applicable law provides otherwise.
        </p>
        <p>
          You must be at least 16 years old to create an account on your own. A younger person may
          use Slovely only with permission and supervision from a parent or legal guardian, where
          permitted by applicable law.
        </p>
      </section>
      <section>
        <h2>4. Acceptable use</h2>
        <p>You may use Slovely for personal language learning. You must not:</p>
        <ul>
          <li>
            use the service unlawfully or to threaten, harass, exploit, or harm another person;
          </li>
          <li>submit content you do not have the right to use;</li>
          <li>attempt to bypass usage limits, security controls, or account restrictions;</li>
          <li>
            probe, reverse engineer, disrupt, overload, scrape, or automate access to the service
            except where the law expressly permits it;
          </li>
          <li>
            use Slovely output to build or train a competing model or service without written
            permission;
          </li>
          <li>introduce malware or attempt to access another user's account or data.</li>
        </ul>
        <p>
          We may restrict or suspend access when reasonably necessary to protect users, the service,
          or third parties, or to comply with law. Where practical, we will explain the reason and
          allow you to contact us.
        </p>
      </section>
      <section>
        <h2>5. Your content and AI processing</h2>
        <p>
          You retain any rights you have in text, recordings, and other content you submit. You give
          Slovely a limited, non-exclusive licence to host, reproduce, transmit, and process that
          content only as needed to operate, secure, and improve the service and provide your
          requested learning features.
        </p>
        <p>
          Your prompts and recent conversation context are sent to AI and speech providers as
          described in the Privacy Notice. Do not submit confidential information or personal data
          about another person unless you are authorised to do so.
        </p>
      </section>
      <section>
        <h2>6. Plans, payment, and cancellation</h2>
        <p>
          Slovely may offer a free practice allowance and paid subscriptions. The price, billing
          interval, included features, and any trial terms shown at checkout form part of your
          agreement. Payments may be handled by Stripe or another provider identified at checkout.
        </p>
        <p>
          You may cancel a recurring subscription through the method presented at purchase or by
          contacting us. Cancellation stops future renewal and normally takes effect at the end of
          the paid billing period. This does not limit any mandatory refund or termination rights.
        </p>
        <p>
          If you are an EU or EEA consumer, you generally have 14 days from concluding a distance
          service contract to withdraw. If you ask for the service to begin during that period, you
          may owe a proportionate amount for service already supplied. To exercise this right, email
          us a clear statement with the account and purchase details needed to identify the
          transaction. Mandatory consumer rights always prevail over these terms.
        </p>
      </section>
      <section>
        <h2>7. Service changes and availability</h2>
        <p>
          We may update models, features, limits, or integrations to improve safety, quality, or
          reliability. We may discontinue a feature or the service after reasonable notice where
          practical. The service may occasionally be unavailable because of maintenance, provider
          outages, security incidents, or events outside our reasonable control.
        </p>
      </section>
      <section>
        <h2>8. Intellectual property</h2>
        <p>
          The Slovely name, interface, software, prompts, documentation, and original service
          content belong to the operator or its licensors. These terms grant only a personal,
          limited, revocable, non-transferable right to use the service under these terms.
        </p>
      </section>
      <section>
        <h2>9. Disclaimers and liability</h2>
        <p>
          We provide Slovely with reasonable care and skill. To the extent permitted by law, the
          service is otherwise provided as available, without a promise that every response will be
          accurate or that access will be uninterrupted.
        </p>
        <p>
          Nothing in these terms excludes liability that cannot legally be excluded, including
          liability for intent, gross negligence, death or personal injury caused by negligence,
          fraud, or mandatory consumer protections. Subject to that rule, we are not responsible for
          indirect or unforeseeable loss, or for loss caused by relying on AI output in a context
          for which Slovely was not designed.
        </p>
      </section>
      <section>
        <h2>10. Ending use</h2>
        <p>
          You may stop using Slovely at any time. To request account deletion, contact us using the
          email below. We may retain limited records where required for legal, accounting,
          fraud-prevention, or dispute purposes. Sections that logically continue after termination,
          including intellectual property, liability, and dispute provisions, remain effective.
        </p>
      </section>
      <section>
        <h2>11. Governing law and disputes</h2>
        <p>
          These terms are governed by Slovenian law, without depriving consumers of mandatory
          protections under the law of their country of residence. Courts with jurisdiction under
          applicable consumer law may hear disputes. Please contact us first so we can try to
          resolve the issue informally.
        </p>
      </section>
      <section>
        <h2>12. Changes and contact</h2>
        <p>
          We may update these terms when the service or law changes. Material changes will be
          announced in the service or by another reasonable method before they take effect.
          Questions, withdrawal notices, and complaints can be sent to{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
      </section>
    </LegalShell>
  );
}

export function PrivacyPage() {
  return (
    <LegalShell
      title="Privacy Notice"
      intro="How Slovely handles account details, practice conversations, recordings, corrections, and service telemetry."
    >
      <section>
        <h2>1. Controller and scope</h2>
        <p>
          The Slovely service operator is the controller responsible for personal data processed
          through Slovely's web app and Telegram service. Contact:{" "}
          <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>.
        </p>
        <p>
          This notice applies when you visit Slovely, create an account, practise through the web or
          Telegram, use voice features, subscribe, or contact us.
        </p>
      </section>
      <section>
        <h2>2. Data we process</h2>
        <div className="legal-table-wrap">
          <table>
            <thead>
              <tr>
                <th>Category</th>
                <th>Examples</th>
                <th>Why we use it</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Account and identity</td>
                <td>
                  Google or Telegram provider ID, email or username, first name, linked provider,
                  account dates
                </td>
                <td>Sign-in, account linking, support, and security</td>
              </tr>
              <tr>
                <td>Learning settings</td>
                <td>
                  Level, interface language, pronouns, correction preferences, voice mode and speed
                </td>
                <td>Personalise lessons and keep settings consistent across web and Telegram</td>
              </tr>
              <tr>
                <td>Practice content</td>
                <td>
                  Your text, recent conversation context, AI replies, corrections, topics, and
                  phrase feedback
                </td>
                <td>Provide conversations, corrections, history, and learning continuity</td>
              </tr>
              <tr>
                <td>Voice data</td>
                <td>
                  Audio submitted for transcription, transcripts, provider and quality metadata
                </td>
                <td>Turn speech into text and, when requested, produce voice replies</td>
              </tr>
              <tr>
                <td>Subscription data</td>
                <td>Plan status, billing provider identifiers, expiry dates, and usage counts</td>
                <td>Manage free allowances, paid access, renewal, and fraud prevention</td>
              </tr>
              <tr>
                <td>Technical and usage data</td>
                <td>
                  Feature events, request IDs, timestamps, errors, device and network information
                  sent in ordinary HTTP requests
                </td>
                <td>Operate, secure, diagnose, and improve Slovely</td>
              </tr>
              <tr>
                <td>Support communications</td>
                <td>Your email and the contents of requests or complaints</td>
                <td>Respond and keep an appropriate record</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>
      <section>
        <h2>3. Where data comes from</h2>
        <p>
          Most data comes directly from you. Google and Telegram provide identity information when
          you choose their sign-in service. Payment providers provide subscription status and
          transaction identifiers. We also generate service events and diagnostic records when
          Slovely handles a request.
        </p>
      </section>
      <section>
        <h2>4. Legal bases</h2>
        <ul>
          <li>
            <strong>Contract:</strong> account creation, learning settings, conversations,
            correction, speech, history, subscription management, and requested support.
          </li>
          <li>
            <strong>Legitimate interests:</strong> service security, abuse prevention, reliability,
            limited product analytics, debugging, and protecting legal claims. We balance these
            interests against your rights.
          </li>
          <li>
            <strong>Legal obligation:</strong> tax, accounting, consumer-protection, and lawful
            authority requests where applicable.
          </li>
          <li>
            <strong>Consent:</strong> only where we specifically ask for it. You may withdraw
            consent at any time without affecting earlier lawful processing.
          </li>
        </ul>
        <p>
          You are not required to provide optional profile details. Without an identity provider and
          the practice content needed for a request, we cannot provide the corresponding account or
          learning feature.
        </p>
      </section>
      <section>
        <h2>5. AI, speech, and other recipients</h2>
        <p>
          Slovely shares only the data needed for the requested feature with service providers
          acting for us or under their own applicable terms:
        </p>
        <ul>
          <li>
            <strong>OpenRouter and routed model providers:</strong> prompts, recent conversation
            context, and generated responses. Slovely requires zero-data-retention routing where
            supported and does not enable prompt logging by default.
          </li>
          <li>
            <strong>Speech providers:</strong> voice recordings, a Slovenian language hint, and
            sometimes the previous assistant message for transcription context. Depending on
            availability and configuration, providers may include ElevenLabs, Google Gemini, OpenAI,
            or Deepgram.
          </li>
          <li>
            <strong>Google and Telegram:</strong> authentication and the Telegram delivery channel
            you choose to use.
          </li>
          <li>
            <strong>Stripe:</strong> checkout and subscription status when paid billing is enabled.
            Slovely does not store full payment-card details.
          </li>
          <li>
            <strong>Hosting, database, and operational providers:</strong> infrastructure, backups,
            monitoring, and secure service delivery.
          </li>
        </ul>
        <p>
          We may also disclose data when required by law, to protect rights and safety, or as part
          of a business reorganisation subject to appropriate safeguards. We do not sell personal
          data or use practice content for third-party advertising.
        </p>
      </section>
      <section>
        <h2>6. International transfers</h2>
        <p>
          Some providers may process data outside Slovenia or the EEA. Where GDPR transfer rules
          apply, we rely on an adequacy decision, approved standard contractual clauses, or another
          lawful safeguard. You may ask us for information about the safeguard relevant to a
          particular provider.
        </p>
      </section>
      <section>
        <h2>7. Retention</h2>
        <p>
          Slovely applies category-specific retention periods measured from collection or the
          relevant event:
        </p>
        <ul>
          <li>chat turns: 90 days;</li>
          <li>short conversation history: 30 days;</li>
          <li>speech transcripts and provider previews: 14 days;</li>
          <li>voice-reply transcript cache: 7 days;</li>
          <li>practice replay diagnostics: 7 days;</li>
          <li>raw analytics events: 180 days;</li>
          <li>integration errors: 90 days, with sensitive details redacted where configured;</li>
          <li>provider logs: 30 days, with sensitive details redacted where configured.</li>
        </ul>
        <p>
          Account, settings, subscription, and legally required transaction records are kept while
          your account or subscription is active and afterward only as needed for legal obligations,
          security, disputes, and deletion processing. Backups may persist for a limited recovery
          cycle before being overwritten.
        </p>
      </section>
      <section>
        <h2>8. Cookies and device storage</h2>
        <p>
          Slovely uses authentication storage and strictly necessary browser mechanisms to keep you
          signed in, protect requests, and remember settings such as interface language. The current
          service does not use third-party advertising cookies. Google, Telegram, Stripe, or other
          embedded provider flows may set their own necessary cookies under their notices.
        </p>
      </section>
      <section>
        <h2>9. Automated processing</h2>
        <p>
          AI models automatically generate lesson replies, corrections, and speech transcripts.
          These outputs affect only your learning experience and access to ordinary service
          features. Slovely does not use them to make decisions that produce legal or similarly
          significant effects about you. You can disregard an answer, try again, or contact us about
          a problem.
        </p>
      </section>
      <section>
        <h2>10. Your rights</h2>
        <p>
          Subject to GDPR conditions, you may request access, correction, deletion, restriction,
          portability, and objection to processing based on legitimate interests. You may withdraw
          consent where consent is the basis. You may also complain to the Slovenian Information
          Commissioner or the supervisory authority where you live or work.
        </p>
        <p>
          Email <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a> from an address or provider
          linked to your account. We may ask for proportionate information to verify your identity.
          We normally respond within one month.
        </p>
      </section>
      <section>
        <h2>11. Security and children</h2>
        <p>
          We use access controls, short-lived access tokens, encrypted transport where deployed with
          HTTPS, provider authentication, database constraints, and limited retention. No system is
          completely secure, so please avoid submitting secrets or unnecessary information about
          other people.
        </p>
        <p>
          Slovely is not directed to children under 16. If you believe a child provided personal
          data without valid parental authorisation, contact us so we can investigate and delete it
          where required.
        </p>
      </section>
      <section>
        <h2>12. Changes</h2>
        <p>
          We will update this notice when data practices, providers, or law materially change. The
          effective date at the top shows the current version. Material changes will be announced
          through the service or another reasonable channel.
        </p>
      </section>
    </LegalShell>
  );
}
