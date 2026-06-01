import {
  LegalLink,
  LegalList,
  LegalParagraph,
  LegalSection,
  LegalSubsection,
} from "@/components/legal/legal-page"

export function PrivacyPolicyContent() {
  return (
    <div className="space-y-10">
      <LegalSection id="introduction" title="1. Introduction">
        <LegalParagraph>
          Sofile Tech LLC (&quot;Sofile&quot;, &quot;we&quot;, &quot;us&quot;, or &quot;our&quot;) is
          committed to protecting your personal data. This Privacy Policy explains what personal
          data we collect, how we use it, who we share it with, and what rights you have in
          relation to it.
        </LegalParagraph>
        <LegalParagraph>
          This policy applies to all users of the Sofile platform accessible at{" "}
          <LegalLink href="https://www.sofile.io">www.sofile.io</LegalLink> (the
          &quot;Service&quot;). It covers data collected via the web application, marketing
          website, and any related communications.
        </LegalParagraph>
        <LegalParagraph>
          We act as the data controller for personal data processed under this policy. Our
          contact details are at the end of this document.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="data-we-collect" title="2. Data We Collect and Why">
        <LegalSubsection title="2.1 Account Data">
          <LegalParagraph>
            When you register for the Service, we collect:
          </LegalParagraph>
          <LegalList
            items={[
              <>
                <strong className="text-foreground">Email address</strong> — used to identify
                your account, send transactional notifications, and provide support.
              </>,
              <>
                <strong className="text-foreground">Password</strong> — stored in hashed form via
                AWS Cognito. We never store or have access to your plaintext password.
              </>,
            ]}
          />
          <LegalParagraph>
            <strong className="text-foreground">Legal basis:</strong> Performance of a contract
            (Art. 6(1)(b) GDPR).
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="2.2 Storage Provider Credentials">
          <LegalParagraph>
            To connect third-party storage providers, you provide credentials such as:
          </LegalParagraph>
          <LegalList
            items={[
              "AWS Access Key ID and Secret Access Key",
              "Backblaze application key ID and application key",
              "IBM COS API credentials",
              "Google Cloud Storage service account keys",
              "OAuth 2.0 tokens for Google Drive, Dropbox, and Microsoft OneDrive",
            ]}
          />
          <LegalParagraph>
            These credentials are encrypted at rest using industry-standard encryption and in
            transit via TLS. They are used exclusively to perform storage operations on your
            behalf within the Service. They are never shared with third parties, used for any
            purpose other than executing the Service, or accessed by Sofile personnel except in
            the case of a documented support request with your explicit consent.
          </LegalParagraph>
          <LegalParagraph>
            <strong className="text-foreground">Legal basis:</strong> Performance of a contract
            (Art. 6(1)(b) GDPR).
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="2.3 Usage and Analytics Data">
          <LegalSubsection title="Website analytics (www.sofile.io)">
            <LegalParagraph>
              We use Google Analytics 4 (GA4) to collect anonymized usage data on our marketing
              website, including pages visited, general geographic region (country-level), browser
              type and operating system, and session duration. GA4 is configured with IP
              anonymization enabled. Analytics cookies are only placed after explicit consent via
              our cookie banner for EU users. We do not use this data for advertising, profiling,
              or behavioral targeting.
            </LegalParagraph>
          </LegalSubsection>
          <LegalSubsection title="Plugin analytics (Sofile Adobe plugin)">
            <LegalParagraph>
              We use Mixpanel to collect anonymized product usage events within the Sofile plugin
              to understand how users interact with the product and where they encounter
              difficulties. Events include feature interactions and navigation patterns. No file
              content, storage credentials, or personally identifiable information is included in
              these events. Mixpanel receives an anonymized user identifier, not your email or
              name.
            </LegalParagraph>
          </LegalSubsection>
          <LegalParagraph>
            <strong className="text-foreground">Legal basis:</strong> Consent (Art. 6(1)(a) GDPR)
            for EU users; Legitimate interests (Art. 6(1)(f) GDPR) for non-EU users.
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="2.4 Technical and Log Data">
          <LegalParagraph>
            Our hosting infrastructure (AWS) automatically collects standard server log data,
            including IP addresses, access timestamps, and request metadata. This data is used for
            security monitoring and operational purposes and is retained for up to 90 days.
          </LegalParagraph>
          <LegalParagraph>
            <strong className="text-foreground">Legal basis:</strong> Legitimate interests (Art.
            6(1)(f) GDPR) — specifically, the interest in maintaining the security and integrity
            of the Service.
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="2.5 Payment Data">
          <LegalParagraph>
            We do not collect or store payment information. All payment processing is handled by
            Paddle.com Market Limited, our Merchant of Record. When you make a purchase, you
            transact directly with Paddle. We receive only a confirmation of payment status
            (success or failure) — no card numbers, bank details, or billing addresses are
            transmitted to or stored by us. Paddle&apos;s privacy policy applies to all payment
            data: <LegalLink href="https://paddle.com/privacy">paddle.com/privacy</LegalLink>.
          </LegalParagraph>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="data-we-do-not-collect" title="3. Data We Do Not Collect">
        <LegalParagraph>For clarity, Sofile does not collect or store:</LegalParagraph>
        <LegalList
          items={[
            "Your media files, videos, photos, or documents. All files remain on your connected storage providers.",
            "Phone numbers or physical addresses.",
            "Sensitive personal data (health, ethnicity, political opinions, etc.).",
            "Data from children under 18 years of age.",
          ]}
        />
      </LegalSection>

      <LegalSection id="cookies" title="4. Cookies">
        <LegalSubsection title="4.1 Essential Cookies">
          <LegalParagraph>
            We use session cookies set by AWS Cognito to maintain your authenticated session.
            These are strictly necessary for the Service to function and do not require consent.
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="4.2 Analytics Cookies">
          <LegalParagraph>
            We use Google Analytics 4 cookies (_ga, _ga_*, _gid) to collect the anonymized usage
            data described in section 2.3. For users in the European Economic Area (EEA) and UK,
            these cookies are only placed after you explicitly consent via our cookie banner. You
            may decline or withdraw consent at any time; this will not affect your ability to use
            the Service.
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="4.3 Managing Cookies">
          <LegalParagraph>
            You can manage cookie preferences at any time via the cookie settings link in the
            footer of our website, or by adjusting your browser settings. Note that disabling
            essential cookies may prevent the Service from functioning correctly.
          </LegalParagraph>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="how-we-share" title="5. How We Share Your Data">
        <LegalParagraph>
          We share personal data only with the following categories of recipients, and only to
          the extent necessary:
        </LegalParagraph>

        <LegalSubsection title="5.1 AWS (Amazon Web Services)">
          <LegalParagraph>
            AWS provides our cloud infrastructure, including Cognito for user authentication and
            database services for storing encrypted credentials. AWS acts as a data processor
            under our instruction. AWS maintains EU-US Data Privacy Framework certification and
            provides Standard Contractual Clauses for international data transfers. AWS Privacy:{" "}
            <LegalLink href="https://aws.amazon.com/privacy">
              aws.amazon.com/privacy
            </LegalLink>
            .
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="5.2 Paddle">
          <LegalParagraph>
            Paddle acts as our Merchant of Record and processes payments independently. They are an
            independent data controller for billing data. Paddle Privacy:{" "}
            <LegalLink href="https://paddle.com/privacy">paddle.com/privacy</LegalLink>.
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="5.3 Google (Analytics)">
          <LegalParagraph>
            Google LLC processes anonymized analytics data on our behalf via GA4. Data is
            processed in accordance with Google&apos;s data processing terms. Google Privacy:{" "}
            <LegalLink href="https://policies.google.com/privacy">
              policies.google.com/privacy
            </LegalLink>
            .
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="5.4 Mixpanel">
          <LegalParagraph>
            Mixpanel Inc. processes anonymized product analytics events from the Sofile plugin on
            our behalf. Mixpanel Privacy:{" "}
            <LegalLink href="https://mixpanel.com/legal/privacy-policy">
              mixpanel.com/legal/privacy-policy
            </LegalLink>
            .
          </LegalParagraph>
        </LegalSubsection>

        <LegalSubsection title="5.5 No Sale of Data">
          <LegalParagraph>
            We do not sell, rent, or trade your personal data to any third party for commercial
            purposes.
          </LegalParagraph>
        </LegalSubsection>
      </LegalSection>

      <LegalSection id="international-transfers" title="6. International Data Transfers">
        <LegalParagraph>
          Sofile Tech LLC is based in Armenia. Your data is stored and processed on AWS
          infrastructure in the EU (Amazon Web Services Europe S.a.r.l., Luxembourg) and
          potentially US regions. AWS provides appropriate safeguards for international transfers
          including Standard Contractual Clauses (SCCs) approved by the European Commission.
        </LegalParagraph>
        <LegalParagraph>
          Google Analytics data may be processed in the United States. Google LLC is certified
          under the EU-US Data Privacy Framework.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="data-retention" title="7. Data Retention">
        <LegalParagraph>We retain your personal data for the following periods:</LegalParagraph>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Account data (email):</strong> Retained for the
              duration of your account. Deleted within 30 days of account deletion request.
            </>,
            <>
              <strong className="text-foreground">Encrypted storage credentials:</strong> Deleted
              immediately upon disconnection of the relevant storage provider, or within 30 days
              of account deletion.
            </>,
            <>
              <strong className="text-foreground">Server logs:</strong> Retained for up to 90
              days.
            </>,
            <>
              <strong className="text-foreground">Analytics data:</strong> Retained in GA4 for 14
              months (Google&apos;s minimum configurable retention period) in anonymized/aggregated
              form.
            </>,
          ]}
        />
        <LegalParagraph>
          Transaction records held by Paddle are subject to Paddle&apos;s retention policy for tax
          and legal compliance purposes.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="your-rights" title="8. Your Rights">
        <LegalParagraph>
          Depending on your location, you may have the following rights regarding your personal
          data:
        </LegalParagraph>
        <LegalList
          items={[
            <>
              <strong className="text-foreground">Right of access (Art. 15 GDPR):</strong> Request
              a copy of the personal data we hold about you.
            </>,
            <>
              <strong className="text-foreground">Right to rectification (Art. 16 GDPR):</strong>{" "}
              Request correction of inaccurate or incomplete data.
            </>,
            <>
              <strong className="text-foreground">Right to erasure (Art. 17 GDPR):</strong> Request
              deletion of your personal data. You may also delete your account directly via the
              account settings panel.
            </>,
            <>
              <strong className="text-foreground">Right to restriction (Art. 18 GDPR):</strong>{" "}
              Request that we limit the processing of your data in certain circumstances.
            </>,
            <>
              <strong className="text-foreground">Right to data portability (Art. 20 GDPR):</strong>{" "}
              Request your account data in a structured, machine-readable format.
            </>,
            <>
              <strong className="text-foreground">Right to object (Art. 21 GDPR):</strong> Object
              to processing based on legitimate interests.
            </>,
            <>
              <strong className="text-foreground">Right to withdraw consent:</strong> Where
              processing is based on consent (e.g., analytics cookies), you may withdraw consent at
              any time without affecting the lawfulness of prior processing.
            </>,
          ]}
        />
        <LegalParagraph>
          To exercise any of these rights, contact us at{" "}
          <LegalLink href="mailto:info@sofile.io">info@sofile.io</LegalLink>. We will respond
          within 30 days. We may need to verify your identity before processing your request.
        </LegalParagraph>
        <LegalParagraph>
          If you are an EU resident and believe we have not handled your data in accordance with
          applicable law, you have the right to lodge a complaint with your national data
          protection supervisory authority.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="security" title="9. Security">
        <LegalParagraph>
          We implement appropriate technical and organizational measures to protect your personal
          data, including:
        </LegalParagraph>
        <LegalList
          items={[
            "Encryption of all storage credentials at rest using industry-standard encryption.",
            "TLS encryption for all data in transit.",
            "Access controls limiting data access to authorized personnel only.",
            "Regular review of security practices.",
          ]}
        />
        <LegalParagraph>
          No method of transmission over the internet or electronic storage is 100% secure. While
          we strive to protect your data, we cannot guarantee absolute security.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="children" title="10. Children">
        <LegalParagraph>
          The Service is not directed at or intended for use by individuals under 18 years of age.
          We do not knowingly collect personal data from children. If you believe we have
          inadvertently collected data from a child, please contact us at{" "}
          <LegalLink href="mailto:info@sofile.io">info@sofile.io</LegalLink> and we will delete
          it promptly.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="changes" title="11. Changes to This Policy">
        <LegalParagraph>
          We may update this Privacy Policy from time to time. We will notify you of material
          changes by email or via a notice in the Service at least 14 days before the changes take
          effect. The current version is always available at{" "}
          <LegalLink href="https://www.sofile.io">www.sofile.io</LegalLink>.
        </LegalParagraph>
      </LegalSection>

      <LegalSection id="contact" title="12. Contact and Data Controller">
        <LegalParagraph>
          If you have any questions about this Privacy Policy or wish to exercise your rights,
          please contact:
        </LegalParagraph>
        <address className="not-italic leading-relaxed text-muted-foreground">
          <strong className="text-foreground">Sofile Tech LLC</strong>
          <br />
          59 Komitas, ap. 205, Yerevan, Armenia, 0014
          <br />
          Email: <LegalLink href="mailto:info@sofile.io">info@sofile.io</LegalLink>
          <br />
          Website: <LegalLink href="https://www.sofile.io">https://www.sofile.io</LegalLink>
        </address>
      </LegalSection>
    </div>
  )
}
