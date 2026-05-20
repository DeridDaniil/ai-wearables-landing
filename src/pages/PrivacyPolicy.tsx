import { LegalLayout, LegalSection } from '../components/layout/LegalLayout';
import { usePageTitle } from '../hooks/usePageTitle';

export function PrivacyPolicy() {
  usePageTitle('Privacy Policy — AI Wearables Landing');

  return (
    <LegalLayout
      title="Privacy Policy"
      intro="How information may be processed when you visit this concept website about wearable AI technology."
    >
      <LegalSection index={1} heading="Introduction">
        <p>
          AI Wearables Landing is a concept and informational website about
          wearable AI technology, product design ideas and future-facing user
          scenarios. It exists to present and explain these concepts and is
          not a commercial service or product.
        </p>
      </LegalSection>

      <LegalSection index={2} heading="Information We Do Not Collect">
        <p>
          In its current version, this website does not provide accounts,
          login, payment, subscription, contact forms or user-generated
          content. As a result, it does not directly collect account data,
          payment data or submitted personal messages.
        </p>
      </LegalSection>

      <LegalSection
        index={3}
        heading="Information That May Be Processed Automatically"
      >
        <p>
          Depending on the hosting provider and deployment configuration,
          standard technical data may be processed automatically, such as IP
          address, browser type, device type, pages visited, approximate
          region, timestamps and basic diagnostic logs. This is typical of
          how web servers and content delivery networks operate.
        </p>
      </LegalSection>

      <LegalSection index={4} heading="Cookies and Analytics">
        <p>
          The current project does not intentionally use tracking cookies or
          advertising cookies. If analytics are added in the future, this
          policy will be updated and, where required, appropriate consent
          mechanisms should be implemented.
        </p>
      </LegalSection>

      <LegalSection index={5} heading="How Information May Be Used">
        <p>Any automatically processed technical data may be used to:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>operate and deliver the website;</li>
          <li>improve performance and reliability;</li>
          <li>diagnose technical issues;</li>
          <li>protect the website's security;</li>
          <li>
            understand general traffic patterns if analytics are enabled
            later.
          </li>
        </ul>
      </LegalSection>

      <LegalSection index={6} heading="Third-Party Services">
        <p>
          Deployment platforms, hosting providers, analytics tools (if added
          later) and any embedded services may process technical data under
          their own privacy policies. Specific providers are intentionally
          not named here unless they are actually used by the project.
        </p>
      </LegalSection>

      <LegalSection index={7} heading="Data Sharing">
        <p>
          This site does not sell personal data. Technical data may be
          processed by service providers only as needed to operate and secure
          the website.
        </p>
      </LegalSection>

      <LegalSection index={8} heading="Data Retention">
        <p>
          The site itself does not maintain a user database. Hosting or server
          logs may be retained by hosting providers according to their own
          retention rules.
        </p>
      </LegalSection>

      <LegalSection index={9} heading="International Users">
        <p>
          Users from different regions may access this site. Privacy rights
          and obligations may vary depending on location and applicable law.
        </p>
      </LegalSection>

      <LegalSection index={10} heading="GDPR / EEA Rights">
        <p>
          Where applicable, individuals may have rights to access, correct,
          delete, restrict or object to processing, as well as rights to data
          portability and to lodge a complaint with a supervisory authority.
          Because this project currently has no user account system, these
          rights mainly relate to technical data processed by hosting or
          analytics providers, if any.
        </p>
      </LegalSection>

      <LegalSection index={11} heading="Children's Privacy">
        <p>
          This site is not directed to children and does not knowingly
          collect children's personal information.
        </p>
      </LegalSection>

      <LegalSection index={12} heading="Security">
        <p>
          Reasonable technical and organizational measures should be used to
          protect the website. However, no website or method of transmission
          over the internet can guarantee absolute security.
        </p>
      </LegalSection>

      <LegalSection index={13} heading="Changes to This Policy">
        <p>
          This policy may be updated over time. When it changes, the
          effective date, last updated date and version will be revised
          accordingly.
        </p>
      </LegalSection>

      <LegalSection index={14} heading="Contact">
        <p>Contact: contact@aiwearables.dev</p>
      </LegalSection>
    </LegalLayout>
  );
}
