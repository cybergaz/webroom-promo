import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Privacy Policy – Webroom",
  description: "Privacy policy for the Webroom Android app.",
};

export default function PrivacyPolicy() {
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
          <h1 className="text-4xl font-bold mb-3">Privacy Policy</h1>
          <p className="text-[#A0A0B0]">Last updated: {lastUpdated}</p>
        </div>

        <div className="prose-custom">
          <Section title="1. Introduction">
            <p>
              Welcome to <strong>Webroom</strong> ("we", "us", or "our"). This Privacy Policy
              explains how we collect, use, and protect your information when you use the Webroom
              Android application (the "App"). By using the App, you agree to the practices
              described in this policy.
            </p>
          </Section>

          <Section title="2. Information We Collect">
            <h3>2.1 Account Information</h3>
            <p>When you register for an account, we collect:</p>
            <ul>
              <li><strong>Full name</strong> — used to identify you in rooms.</li>
              <li>
                <strong>Email address or phone number</strong> — at least one is required for
                account creation and login. Both are optional; you may provide either or both.
              </li>
              <li>
                <strong>Password</strong> — stored as a secure hash on our servers. We never
                store your plaintext password.
              </li>
            </ul>

            <h3>2.2 Device Information</h3>
            <p>We automatically collect:</p>
            <ul>
              <li>
                <strong>Device identifier</strong> — a randomly generated UUID stored in your
                device&apos;s secure keystore. This is used to manage your active sessions.
              </li>
              <li>
                <strong>Device name</strong> — the friendly name of your device (e.g., "Galaxy S24"),
                used to display active sessions in your profile.
              </li>
              <li>
                <strong>App version</strong> — used to ensure compatibility with our servers.
              </li>
            </ul>

            <h3>2.3 Audio Data</h3>
            <ul>
              <li>
                <strong>Microphone access</strong> — the App requests microphone permission when you
                join an audio room. Audio is streamed in real time via Stream Video. We do not
                store live audio on our servers.
              </li>
              <li>
                <strong>Recordings</strong> — if you choose to record a session, the recording is
                saved <em>locally on your device only</em>. We do not upload or store recordings
                on our servers.
              </li>
            </ul>

            <h3>2.4 Usage Data</h3>
            <p>
              We collect minimal operational data such as room membership events and session
              activity solely to deliver the App&apos;s core features (e.g., knowing who is in a room,
              handling join/leave events). We do not collect analytics, crash reports through
              third-party analytics SDKs, or usage telemetry beyond what is needed to operate the
              service.
            </p>
          </Section>

          <Section title="3. How We Use Your Information">
            <p>We use the information we collect to:</p>
            <ul>
              <li>Create and manage your account.</li>
              <li>Authenticate you and maintain your session security.</li>
              <li>Enable real-time audio communication within rooms.</li>
              <li>Allow admins to manage rooms and participants.</li>
              <li>Send you service-related communications (e.g., account approval status).</li>
              <li>Detect and prevent abuse or unauthorised access.</li>
            </ul>
            <p>
              We do <strong>not</strong> use your data for advertising, profiling, or sale to
              third parties.
            </p>
          </Section>

          <Section title="4. Third-Party Services">
            <p>
              The App uses the following third-party service to deliver core functionality:
            </p>
            <ul>
              <li>
                <strong>Stream Video (GetStream.io)</strong> — provides real-time audio infrastructure
                for rooms. Audio data is transmitted through Stream&apos;s infrastructure during active
                calls. Stream&apos;s privacy practices are governed by their{" "}
                <a href="https://getstream.io/legal/privacy-policy/" target="_blank" rel="noopener noreferrer">
                  Privacy Policy
                </a>
                .
              </li>
            </ul>
            <p>
              We do not integrate any advertising networks, analytics SDKs, or social media SDKs.
            </p>
          </Section>

          <Section title="5. Data Storage and Security">
            <ul>
              <li>
                Account data is stored on our servers, which are protected by industry-standard
                security measures including encryption in transit (HTTPS/TLS) and at rest.
              </li>
              <li>
                Sensitive credentials (session tokens, device IDs) are stored in your device&apos;s
                secure storage (Android Keystore).
              </li>
              <li>
                We retain your account data for as long as your account is active. If you request
                account deletion, we will delete your personal data within 30 days.
              </li>
              <li>
                Recordings are stored locally on your device and are subject to your device&apos;s
                own storage and security settings.
              </li>
            </ul>
          </Section>

          <Section title="6. Permissions Requested">
            <table>
              <thead>
                <tr>
                  <th>Permission</th>
                  <th>Purpose</th>
                </tr>
              </thead>
              <tbody>
                <tr>
                  <td>RECORD_AUDIO / Microphone</td>
                  <td>Required to speak in live audio rooms</td>
                </tr>
                <tr>
                  <td>INTERNET</td>
                  <td>Required to connect to rooms and our servers</td>
                </tr>
                <tr>
                  <td>WAKE_LOCK</td>
                  <td>Keeps screen active during an active audio session</td>
                </tr>
                <tr>
                  <td>ACCESS_NETWORK_STATE</td>
                  <td>Detects connectivity changes to show connection status</td>
                </tr>
              </tbody>
            </table>
            <p>
              Microphone permission is only active while you are in an audio room. It is not
              accessed in the background.
            </p>
          </Section>

          <Section title="7. Children's Privacy">
            <p>
              The App is not directed at children under the age of 13. We do not knowingly collect
              personal information from children under 13. If you believe a child under 13 has
              provided us with personal information, please contact us and we will delete it promptly.
            </p>
          </Section>

          <Section title="8. Your Rights">
            <p>Depending on your location, you may have the right to:</p>
            <ul>
              <li>Access the personal data we hold about you.</li>
              <li>Request correction of inaccurate data.</li>
              <li>Request deletion of your account and associated data.</li>
              <li>Object to or restrict certain processing of your data.</li>
              <li>
                Lodge a complaint with your local data protection authority (e.g., ICO in the UK,
                CNIL in France).
              </li>
            </ul>
            <p>
              To exercise any of these rights, contact us at the email address below.
            </p>
          </Section>

          <Section title="9. Data Sharing">
            <p>
              We do not sell, rent, or share your personal data with third parties for their own
              marketing purposes. We may share data only:
            </p>
            <ul>
              <li>With service providers that help us operate the App (e.g., Stream Video as described above).</li>
              <li>If required by law or to protect the rights and safety of our users.</li>
            </ul>
          </Section>

          <Section title="10. Changes to This Policy">
            <p>
              We may update this Privacy Policy from time to time. When we do, we will update the
              "Last updated" date at the top of this page. We encourage you to review this page
              periodically. Continued use of the App after changes constitutes your acceptance of
              the updated policy.
            </p>
          </Section>

          <Section title="11. Contact Us">
            <p>
              If you have questions, concerns, or requests regarding this Privacy Policy or your
              personal data, please contact us:
            </p>
            <div className="contact-block">
              <p><strong>Webroom</strong></p>
              <p>
                Email:{" "}
                <a href="mailto:privacy@webroom.app">privacy@webroom.app</a>
              </p>
            </div>
            <p>
              We will respond to all legitimate requests within 30 days.
            </p>
          </Section>
        </div>
      </main>

      <footer className="border-t border-[#2A2A3A] py-8 px-6 text-center text-sm text-[#606070]">
        <Link href="/" className="hover:text-white transition-colors">← Back to Webroom home</Link>
        <span className="mx-3">·</span>
        <Link href="/terms" className="hover:text-white transition-colors">Terms of Service</Link>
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
        .prose-custom h3 {
          font-size: 1rem;
          font-weight: 600;
          margin-top: 1.5rem;
          margin-bottom: 0.5rem;
          color: #e0e0f0;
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
        .prose-custom em {
          color: #c0c0d0;
          font-style: italic;
        }
        .prose-custom a {
          color: #6C63FF;
          text-decoration: underline;
        }
        .prose-custom a:hover {
          color: #8B85FF;
        }
        .prose-custom table {
          width: 100%;
          border-collapse: collapse;
          margin-bottom: 1rem;
          font-size: 0.9rem;
        }
        .prose-custom th {
          background: #1A1A26;
          color: #ffffff;
          text-align: left;
          padding: 0.6rem 0.875rem;
          border: 1px solid #2A2A3A;
          font-weight: 600;
        }
        .prose-custom td {
          color: #A0A0B0;
          padding: 0.6rem 0.875rem;
          border: 1px solid #2A2A3A;
        }
        .prose-custom td:first-child {
          color: #e0e0f0;
          font-family: var(--font-mono, monospace);
          font-size: 0.82rem;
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
