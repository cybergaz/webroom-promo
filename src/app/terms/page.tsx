import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Terms of Service – Webroom",
  description: "Terms of service for the Webroom Android app.",
};

export default function Terms() {
  const lastUpdated = "April 10, 2026";

  return (
    <div className="flex flex-col min-h-full">
      {/* Nav */}
      <header className="border-b border-[#2A2A3A] bg-[#0A0A0F]/90 backdrop-blur-md">
        <div className="max-w-3xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-3 hover:opacity-80 transition-opacity">
            <Image src="/app_icon.png" alt="Webroom" width={28} height={28} className="rounded-lg" />
            <span className="font-semibold tracking-tight">Webroom</span>
          </Link>
          <Link href="/" className="text-sm text-[#A0A0B0] hover:text-white transition-colors">
            ← Back to home
          </Link>
        </div>
      </header>

      <main className="flex-1 max-w-3xl mx-auto w-full px-6 py-16">
        <div className="mb-10">
          <h1 className="text-4xl font-bold mb-3">Terms of Service</h1>
          <p className="text-[#A0A0B0]">Last updated: {lastUpdated}</p>
        </div>

        <div className="prose-custom">
          <Section title="1. Acceptance of Terms">
            <p>
              By downloading, installing, or using the Webroom application (the "App"), you agree
              to be bound by these Terms of Service ("Terms"). If you do not agree to these Terms,
              do not use the App.
            </p>
          </Section>

          <Section title="2. Eligibility">
            <p>
              You must be at least 13 years of age to use the App. By using the App, you represent
              and warrant that you meet this requirement. If you are under 18, you represent that
              your parent or guardian has reviewed and agreed to these Terms.
            </p>
            <p>
              Account access is subject to admin approval. We reserve the right to reject or revoke
              any account at our discretion.
            </p>
          </Section>

          <Section title="3. Account Responsibilities">
            <ul>
              <li>
                You are responsible for maintaining the confidentiality of your account credentials
                and for all activity that occurs under your account.
              </li>
              <li>
                You must provide accurate information when registering and keep it up to date.
              </li>
              <li>
                You must notify us immediately if you suspect unauthorised access to your account.
              </li>
              <li>
                You may not share your account credentials or allow others to access your account.
              </li>
            </ul>
          </Section>

          <Section title="4. Acceptable Use">
            <p>You agree not to use the App to:</p>
            <ul>
              <li>Transmit any content that is unlawful, harassing, defamatory, abusive, or otherwise objectionable.</li>
              <li>Impersonate any person or entity.</li>
              <li>Interfere with or disrupt the integrity or performance of the App or its servers.</li>
              <li>Attempt to gain unauthorised access to any part of the App or its related systems.</li>
              <li>Record, distribute, or publish conversations without the consent of all participants.</li>
              <li>Violate any applicable local, national, or international law or regulation.</li>
            </ul>
          </Section>

          <Section title="5. Audio Rooms and Content">
            <p>
              The App facilitates real-time audio communication between users within rooms. You are
              solely responsible for the content you transmit. We do not monitor room content in
              real time but reserve the right to investigate reports of violations and take
              appropriate action, including account suspension or termination.
            </p>
            <p>
              Recordings made using the App&apos;s recording feature are saved locally on your device.
              You are responsible for ensuring you have obtained necessary consent from all
              participants before recording any session.
            </p>
          </Section>

          <Section title="6. Intellectual Property">
            <p>
              All rights, title, and interest in and to the App, including all intellectual property
              rights, are and will remain the exclusive property of Webroom and its licensors. These
              Terms do not grant you any rights to use Webroom&apos;s trademarks, logos, or other brand
              features.
            </p>
            <p>
              You retain ownership of any content you create or transmit through the App. By using
              the App, you grant us a limited, non-exclusive licence to process that content solely
              to the extent necessary to operate and provide the service.
            </p>
          </Section>

          <Section title="7. Disclaimers">
            <p>
              The App is provided on an <strong>"as is"</strong> and{" "}
              <strong>"as available"</strong> basis without warranties of any kind, either express
              or implied, including but not limited to warranties of merchantability, fitness for a
              particular purpose, or non-infringement.
            </p>
            <p>
              We do not warrant that the App will be uninterrupted, error-free, or free of viruses
              or other harmful components. We do not warrant the accuracy or completeness of any
              information provided through the App.
            </p>
          </Section>

          <Section title="8. Limitation of Liability">
            <p>
              To the maximum extent permitted by applicable law, Webroom and its affiliates,
              officers, employees, and agents shall not be liable for any indirect, incidental,
              special, consequential, or punitive damages, including but not limited to loss of
              profits, data, goodwill, or other intangible losses, resulting from:
            </p>
            <ul>
              <li>Your use of or inability to use the App;</li>
              <li>Any unauthorised access to or alteration of your data;</li>
              <li>Any third-party conduct or content transmitted through the App;</li>
              <li>Any other matter relating to the App.</li>
            </ul>
          </Section>

          <Section title="9. Termination">
            <p>
              We may suspend or terminate your access to the App at any time, with or without
              notice, for conduct that we believe violates these Terms or is otherwise harmful to
              other users, us, or third parties, or for any other reason at our sole discretion.
            </p>
            <p>
              You may stop using the App at any time. To request account deletion, contact us at
              the address below.
            </p>
          </Section>

          <Section title="10. Changes to Terms">
            <p>
              We may modify these Terms at any time. When we do, we will update the "Last updated"
              date above. Your continued use of the App after any changes constitutes your
              acceptance of the new Terms. If you do not agree with the updated Terms, you must
              stop using the App.
            </p>
          </Section>

          <Section title="11. Governing Law">
            <p>
              These Terms shall be governed by and construed in accordance with applicable law,
              without regard to conflict of law provisions.
            </p>
          </Section>

          <Section title="12. Contact">
            <p>
              If you have any questions about these Terms, please contact us:
            </p>
            <div className="contact-block">
              <p><strong>Webroom</strong></p>
              <p>
                Email:{" "}
                <a href="mailto:legal@webroom.app">legal@webroom.app</a>
              </p>
            </div>
          </Section>
        </div>
      </main>

      <footer className="border-t border-[#2A2A3A] py-8 px-6 text-center text-sm text-[#606070]">
        <Link href="/" className="hover:text-white transition-colors">← Back to Webroom home</Link>
        <span className="mx-3">·</span>
        <Link href="/privacy-policy" className="hover:text-white transition-colors">Privacy Policy</Link>
      </footer>

      <style>{`
        .prose-custom h2 {
          font-size: 1.375rem;
          font-weight: 700;
          margin-top: 2.5rem;
          margin-bottom: 0.75rem;
          color: #ffffff;
          padding-bottom: 0.5rem;
          border-bottom: 1px solid #2A2A3A;
        }
        .prose-custom p {
          color: #A0A0B0;
          line-height: 1.75;
          margin-bottom: 0.875rem;
        }
        .prose-custom ul {
          list-style: disc;
          padding-left: 1.5rem;
          color: #A0A0B0;
          line-height: 1.75;
          margin-bottom: 1rem;
          display: flex;
          flex-direction: column;
          gap: 0.375rem;
        }
        .prose-custom strong {
          color: #ffffff;
          font-weight: 600;
        }
        .prose-custom a {
          color: #6C63FF;
          text-decoration: underline;
        }
        .prose-custom a:hover {
          color: #8B85FF;
        }
        .contact-block {
          background: #12121A;
          border: 1px solid #2A2A3A;
          border-radius: 0.75rem;
          padding: 1rem 1.25rem;
          margin: 0.75rem 0 1rem;
        }
        .contact-block p {
          margin-bottom: 0.25rem;
        }
      `}</style>
    </div>
  );
}

function Section({
  title,
  children,
}: {
  title: string;
  children: React.ReactNode;
}) {
  return (
    <div className="prose-custom">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
