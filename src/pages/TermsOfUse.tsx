import { LegalLayout, LegalSection } from '../components/layout/LegalLayout';
import { usePageTitle } from '../hooks/usePageTitle';

export function TermsOfUse() {
  usePageTitle('Terms of Use — AI Wearables Landing');

  return (
    <LegalLayout
      title="Terms of Use"
      intro="The terms that apply when you access and use this concept website about wearable AI technology."
    >
      <LegalSection index={1} heading="Acceptance of Terms">
        <p>
          By accessing or using this website, you agree to these Terms of
          Use. If you do not agree, please do not use the website.
        </p>
      </LegalSection>

      <LegalSection index={2} heading="About This Website">
        <p>
          AI Wearables Landing is a concept and informational website about
          wearable AI technology, product design ideas and future-facing user
          scenarios. It is presentational in nature.
        </p>
      </LegalSection>

      <LegalSection index={3} heading="No Professional Advice">
        <p>
          All content is provided for general informational and educational
          purposes only. It is not medical, legal, financial, security or
          other professional advice, and should not be relied upon as such.
        </p>
      </LegalSection>

      <LegalSection index={4} heading="No Affiliation">
        <p>
          Unless explicitly stated, this project is not affiliated with,
          endorsed by or sponsored by any third-party brand. Any third-party
          names that may appear are the property of their respective owners
          and are referenced only for descriptive or illustrative purposes.
        </p>
      </LegalSection>

      <LegalSection index={5} heading="Intellectual Property">
        <p>
          All original website design, layout, text and visual presentation
          belong to the project owner unless otherwise stated. Third-party
          assets, generated images, fonts, icons or libraries remain subject
          to their own licenses.
        </p>
      </LegalSection>

      <LegalSection index={6} heading="Permitted Use">
        <p>
          You may view this website for personal, educational or
          informational purposes.
        </p>
      </LegalSection>

      <LegalSection index={7} heading="Prohibited Use">
        <p>You must not:</p>
        <ul className="list-disc space-y-1 pl-5">
          <li>attempt to disrupt or interfere with the website;</li>
          <li>reverse engineer or aggressively scrape the website;</li>
          <li>misuse the website or copy it for misleading commercial use;</li>
          <li>use the website in violation of applicable law.</li>
        </ul>
      </LegalSection>

      <LegalSection index={8} heading="External Links">
        <p>
          If external links are added later, they are provided for
          convenience only. This project is not responsible for the content,
          accuracy or practices of third-party websites.
        </p>
      </LegalSection>

      <LegalSection index={9} heading="AI and Future Technology Content">
        <p>
          This site may describe AI wearable concepts and near-future
          technology scenarios. Such content is illustrative and may not
          represent actual product availability, performance or guarantees.
        </p>
      </LegalSection>

      <LegalSection index={10} heading="Disclaimer of Warranties">
        <p>
          The website is provided on an &ldquo;as is&rdquo; and &ldquo;as
          available&rdquo; basis, without warranties of any kind, whether
          express or implied.
        </p>
      </LegalSection>

      <LegalSection index={11} heading="Limitation of Liability">
        <p>
          To the maximum extent permitted by law, the project owner is not
          liable for any damages arising from or related to the use of this
          website.
        </p>
      </LegalSection>

      <LegalSection index={12} heading="Changes to Terms">
        <p>
          These Terms may be updated over time. When they change, the
          effective date, last updated date and version will be revised
          accordingly.
        </p>
      </LegalSection>

      <LegalSection index={13} heading="Governing Law">
        <p>
          These Terms are governed by the laws of Germany and applicable
          European Union law, unless mandatory local consumer protection
          laws provide otherwise.
        </p>
      </LegalSection>

      <LegalSection index={14} heading="Contact">
        <p>Contact: contact@aiwearables.dev</p>
      </LegalSection>
    </LegalLayout>
  );
}
