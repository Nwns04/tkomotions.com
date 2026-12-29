import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description: 'How TKO Motions collects, uses, and protects information.',
  alternates: { canonical: '/privacy' },
};

const sections = [
  {
    title: 'INFORMATION WE COLLECT',
    body: 'We collect information you provide directly — such as your name, email address, company name, phone number, and any project details you submit through our contact form.',
  },
  {
    title: 'WHY WE COLLECT IT',
    body: 'We use this information to respond to project enquiries, provide our services, and communicate about work you have asked us to consider or deliver.',
  },
  {
    title: 'CONTACT-FORM DATA',
    body: 'When you submit the project intake form, your details are sent to our team by email. We do not sell this data, and we do not use it for marketing without your consent.',
  },
  {
    title: 'COOKIES',
    body: 'We may use cookies and similar technologies to operate the site and understand how visitors use it. Where required by law, we will ask for consent before setting non-essential cookies.',
  },
  {
    title: 'ANALYTICS',
    body: 'If analytics tools are in use, they collect aggregated, non-identifying information about visits to this site.',
  },
  {
    title: 'THIRD-PARTY SERVICES',
    body: 'We use third-party providers for email delivery, hosting, and related infrastructure. These providers process data on our behalf under their own terms.',
  },
  {
    title: 'PAYMENT SERVICES',
    body: 'Where applicable, payment processing is handled by third-party providers. TKO Motions does not store full card details.',
  },
  {
    title: 'DATA RETENTION',
    body: 'We retain project enquiry data for as long as needed to respond to the enquiry and for legitimate business record-keeping, unless a longer retention period is required by law.',
  },
  {
    title: 'DATA SECURITY',
    body: 'We take reasonable measures to protect information submitted to us. No system is completely secure, and we cannot guarantee absolute security.',
  },
  {
    title: 'YOUR RIGHTS',
    body: 'You may contact us to request access to, correction of, or deletion of personal information we hold about you.',
  },
  {
    title: 'CONTACT',
    body: 'For privacy questions, contact hello@tkomotions.com.',
  },
  {
    title: 'POLICY UPDATES',
    body: 'This policy may be updated. The current version is always available on this page.',
  },
];

export default function PrivacyPage() {
  return (
    <>
      <section className="kh-container pt-20 pb-14">
        <p className="kh-label mb-12 flex justify-between border-b border-kh-rule pb-3">
          <span>LEGAL / PRIVACY</span>
          <span className="text-right">LAST UPDATED: 15 OCTOBER 2026</span>
        </p>
        <h1 className="max-w-4xl text-4xl font-medium leading-[0.98] tracking-[-0.06em] md:text-6xl">
          PRIVACY
          <br />
          <em className="not-italic text-kh-green">POLICY.</em>
        </h1>
        <p className="mt-8 max-w-2xl text-base leading-relaxed text-kh-muted">
          <strong className="font-medium text-kh-ink">This is a working draft.</strong> Before public launch, replace this content with a policy reviewed for your jurisdiction.
        </p>
      </section>

      <section className="kh-container pb-24">
        <div className="grid gap-12 md:gap-16">
          <article id="assistant" className="scroll-mt-24 border-t border-kh-rule pt-6">
            <h2 className="text-xl font-medium md:text-2xl">BUSINESS ASSISTANT AND DEMO</h2>
            <div className="mt-3 max-w-2xl space-y-4 text-base leading-relaxed text-kh-muted">
              <p>Notice version: 2026-10-15. The fictional property demo helps you explore sample homes and prepare an enquiry. Use sample details and avoid sensitive information, passwords and payment details. Chat text may be sent to configured AI providers to prepare a response; provider terms, processing locations and international transfer arrangements require review before launch.</p>
              <p>Saving contact details requires a separate, unchecked permission choice. It allows the team to save and respond to that enquiry, including a requested appointment or follow-up. It does not provide marketing permission. You can continue chatting without submitting a contact form.</p>
              <p>The default product retention period is 90 days since the most recent activity for conversations and linked enquiries, including lead contact details, message content, appointments and follow-ups. A business can choose a shorter period. This is our proposed product policy, not a statutory retention period. Legal holds can delay erasure. Financial and accounting records remain separate and require a reviewed retention schedule.</p>
              <p>The demo uses an encrypted visitor cookie for up to seven days to associate your browser with its conversation. During a database outage it may also hold a small encrypted fictional chat context. Cookie classification, any additional consent requirements and the final retention policy remain subject to review before launch.</p>
              <p>Use “Withdraw contact permission and request deletion” below the demo to close the current chat, withdraw enquiry permission and record a deletion request. Your browser copy is cleared when accepted. Erasure may wait for review, a legal hold or work already in flight. Emails already delivered, provider records and backups need separate review. A new chat starts a new visitor session.</p>
              <p>Business owners can record visitor-data or account-deletion requests under Privacy and data in their workspace. Account closure requires review; submitting a request does not delete required financial records or confirm that the account has been closed. For access, corrections, objections, restriction, withdrawal or deletion assistance, contact <a href="mailto:hello@tkomotions.com" className="text-kh-green underline">hello@tkomotions.com</a></p>
            </div>
          </article>
          {sections.map((section, i) => (
            <article key={section.title} className="border-t border-kh-rule pt-6">
              <span className="font-mono text-[9px] tracking-[0.055em] text-kh-muted">{String(i + 1).padStart(2, '0')}</span>
              <h2 className="mt-2 max-w-2xl text-xl font-medium tracking-[-0.02em] md:text-2xl">{section.title}</h2>
              <p className="mt-3 max-w-2xl text-base leading-relaxed text-kh-muted">{section.body}</p>
            </article>
          ))}
        </div>
      </section>
    </>
  );
}
