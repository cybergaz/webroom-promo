import Image from "next/image";
import Link from "next/link";

export default function Home() {
  return (
    <div className="flex flex-col min-h-full">
      <Nav />
      <main className="flex-1">
        <Hero />
        <Features />
        <HowItWorks />
        <DataSafety />
      </main>
      <Footer />
    </div>
  );
}

function Nav() {
  return (
    <header className="sticky top-0 z-50 border-b border-[#2A2A3A] bg-[#0A0A0F]/90 backdrop-blur-md">
      <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
        <div className="flex items-center gap-3">
          <Image
            src="/app_icon.png"
            alt="Webroom icon"
            width={32}
            height={32}
            className="rounded-lg"
          />
          <span className="font-semibold text-lg tracking-tight">Webroom</span>
        </div>
        <nav className="flex items-center gap-6 text-sm text-[#A0A0B0]">
          <Link href="#features" className="hover:text-white transition-colors">
            Features
          </Link>
          <Link href="#data-safety" className="hover:text-white transition-colors">
            Data Safety
          </Link>
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms
          </Link>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section className="relative overflow-hidden py-28 px-6">
      {/* Glow blob */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[500px] rounded-full bg-[#6C63FF]/10 blur-3xl" />

      <div className="relative max-w-3xl mx-auto text-center flex flex-col items-center gap-8">
        <Image
          src="/app_icon.png"
          alt="Webroom app icon"
          width={96}
          height={96}
          className="rounded-3xl shadow-xl shadow-[#6C63FF]/30"
          priority
        />

        <div className="flex flex-col gap-4">
          <h1 className="text-5xl sm:text-6xl font-bold tracking-tight">
            Live Audio Rooms,{" "}
            <span className="text-[#6C63FF]">Done Right</span>
          </h1>
          <p className="text-xl text-[#A0A0B0] max-w-xl mx-auto leading-relaxed">
            Webroom lets you join and host real-time audio sessions with your
            team. Push-to-talk, recordings, role management — all in one
            focused app.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row items-center gap-4">
          <a
            href="https://play.google.com/store"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-3 px-6 py-3 rounded-xl bg-[#6C63FF] hover:bg-[#8B85FF] transition-colors font-medium text-white shadow-lg shadow-[#6C63FF]/30"
          >
            <GooglePlayIcon />
            Get it on Google Play
          </a>
        </div>

        <p className="text-sm text-[#606070]">Android 5.0+ required</p>
      </div>
    </section>
  );
}

function Features() {
  const features = [
    {
      icon: <MicIcon />,
      title: "Live Audio Rooms",
      description:
        "Join or host real-time audio sessions with crystal-clear quality powered by Stream Video.",
    },
    {
      icon: <PttIcon />,
      title: "Push-to-Talk",
      description:
        "Hold to speak, release to listen. Keep sessions organised with one-at-a-time communication.",
    },
    {
      icon: <RecordIcon />,
      title: "Session Recordings",
      description:
        "Missed something? Every session can be recorded and replayed directly from the app.",
    },
    {
      icon: <PeopleIcon />,
      title: "Role-Based Access",
      description:
        "Admins manage rooms and participants while users stay focused on listening and speaking.",
    },
    {
      icon: <LiveIcon />,
      title: "Real-Time Participants",
      description:
        "See everyone in the room as they join or leave, with live status indicators.",
    },
    {
      icon: <ShieldIcon />,
      title: "Secure by Design",
      description:
        "Credentials are stored in device secure storage. Admin-approval signup keeps rooms trusted.",
    },
  ];

  return (
    <section id="features" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Everything you need for{" "}
            <span className="text-[#6C63FF]">focused audio</span>
          </h2>
          <p className="text-[#A0A0B0] text-lg max-w-xl mx-auto">
            Webroom is built for teams that communicate in real time. Simple,
            reliable, and distraction-free.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((f) => (
            <div
              key={f.title}
              className="p-6 rounded-2xl bg-[#12121A] border border-[#2A2A3A] flex flex-col gap-4 hover:border-[#6C63FF]/50 transition-colors"
            >
              <div className="w-12 h-12 rounded-xl bg-[#6C63FF]/15 flex items-center justify-center text-[#6C63FF]">
                {f.icon}
              </div>
              <div>
                <h3 className="font-semibold text-lg mb-1">{f.title}</h3>
                <p className="text-[#A0A0B0] text-sm leading-relaxed">
                  {f.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function HowItWorks() {
  const steps = [
    {
      step: "01",
      title: "Request an Account",
      description:
        "Sign up with your name, email or phone number, and a password. Your request is reviewed and approved by an admin.",
    },
    {
      step: "02",
      title: "Join or Create a Room",
      description:
        "Once approved, browse available rooms or create your own. Rooms are live and ready to join instantly.",
    },
    {
      step: "03",
      title: "Speak and Listen",
      description:
        "Use push-to-talk to speak when needed. Listen to others in real time. Record the session to review later.",
    },
  ];

  return (
    <section className="py-24 px-6 bg-[#12121A]">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">How it works</h2>
          <p className="text-[#A0A0B0] text-lg max-w-xl mx-auto">
            Get up and running in minutes.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {steps.map((s) => (
            <div key={s.step} className="flex flex-col gap-4">
              <span className="text-4xl font-bold text-[#6C63FF]/30">
                {s.step}
              </span>
              <h3 className="text-xl font-semibold">{s.title}</h3>
              <p className="text-[#A0A0B0] leading-relaxed">{s.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function DataSafety() {
  const items = [
    {
      label: "Microphone",
      detail: "Used only while you are actively in an audio room.",
    },
    {
      label: "Account data",
      detail: "Name, email or phone, stored on our servers. Not sold to third parties.",
    },
    {
      label: "Device identifiers",
      detail: "A random device ID is generated to manage your sessions.",
    },
    {
      label: "Recordings",
      detail: "Saved locally on your device only. We do not upload or store recordings on our servers.",
    },
    {
      label: "No ads",
      detail: "Webroom contains no advertising and does not share data with ad networks.",
    },
  ];

  return (
    <section id="data-safety" className="py-24 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl sm:text-4xl font-bold mb-4">
            Data{" "}
            <span className="text-[#6C63FF]">Safety</span>
          </h2>
          <p className="text-[#A0A0B0] text-lg max-w-xl mx-auto">
            We keep it simple — your data is used to run the app, nothing more.
          </p>
        </div>

        <div className="max-w-2xl mx-auto flex flex-col gap-4">
          {items.map((item) => (
            <div
              key={item.label}
              className="flex gap-4 p-5 rounded-xl bg-[#12121A] border border-[#2A2A3A]"
            >
              <div className="mt-0.5 w-5 h-5 flex-shrink-0 text-[#22C55E]">
                <CheckIcon />
              </div>
              <div>
                <span className="font-medium">{item.label}</span>
                <span className="text-[#A0A0B0]"> — {item.detail}</span>
              </div>
            </div>
          ))}
        </div>

        <p className="text-center text-sm text-[#606070] mt-8">
          Read our full{" "}
          <Link
            href="/privacy-policy"
            className="text-[#6C63FF] hover:text-[#8B85FF] underline"
          >
            Privacy Policy
          </Link>{" "}
          for complete details.
        </p>
      </div>
    </section>
  );
}

function Footer() {
  return (
    <footer className="border-t border-[#2A2A3A] py-10 px-6">
      <div className="max-w-5xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-[#606070]">
        <div className="flex items-center gap-2">
          <Image
            src="/app_icon.png"
            alt="Webroom"
            width={20}
            height={20}
            className="rounded"
          />
          <span>© {new Date().getFullYear()} Webroom. All rights reserved.</span>
        </div>
        <nav className="flex gap-6">
          <Link href="/privacy-policy" className="hover:text-white transition-colors">
            Privacy Policy
          </Link>
          <Link href="/terms" className="hover:text-white transition-colors">
            Terms of Service
          </Link>
        </nav>
      </div>
    </footer>
  );
}

// ── Icons ────────────────────────────────────────────────────────────────────

function MicIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z" />
      <path d="M19 10v2a7 7 0 0 1-14 0v-2" />
      <line x1="12" y1="19" x2="12" y2="23" />
      <line x1="8" y1="23" x2="16" y2="23" />
    </svg>
  );
}

function PttIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <circle cx="12" cy="12" r="3" fill="currentColor" stroke="none" />
    </svg>
  );
}

function RecordIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10" />
      <polygon points="10 8 16 12 10 16 10 8" fill="currentColor" stroke="none" />
    </svg>
  );
}

function PeopleIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
      <circle cx="9" cy="7" r="4" />
      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
    </svg>
  );
}

function LiveIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.9 12 19.79 19.79 0 0 1 1.81 3.36 2 2 0 0 1 3.8 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.91 8.72a16 16 0 0 0 6.29 6.29l1.8-1.81a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 22 16.92z" />
    </svg>
  );
}

function ShieldIcon() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
    </svg>
  );
}

function CheckIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}

function GooglePlayIcon() {
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
      <path d="M3.18 23.76c.29.17.63.18.94.03L15.64 12 12 8.36 3.18 23.76zM20.74 10.14l-2.8-1.6-3.44 3.46 3.44 3.46 2.82-1.62c.8-.46.8-1.24-.02-1.7zM2.13.47C1.82.64 1.6.97 1.6 1.4v21.2c0 .43.22.76.53.93L13.76 12 2.13.47zM15.64 12L4.12.24c-.31-.15-.65-.14-.94.03L15.64 12z" />
    </svg>
  );
}
