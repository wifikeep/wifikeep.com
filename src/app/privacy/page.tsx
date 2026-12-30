import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Privacy Policy — WiFiKeep",
  description: "How WiFiKeep collects, encrypts, and protects account and Wi-Fi credential data.",
};

// DRAFT — PENDING LEGAL REVIEW
export default function PrivacyPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-slate-300">
      <div className="mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
        Draft policy pending final legal review. Questions can be sent to{" "}
        <a href="mailto:support@wifikeep.com" className="underline">support@wifikeep.com</a>.
      </div>

      <h1 className="text-4xl font-black text-white mb-4">Privacy Policy</h1>
      <p className="text-sm text-slate-400 mb-10">Effective Date: December 30, 2026</p>

      <div className="space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-white mb-2">1. Information We Store</h2>
          <p>
            To synchronize Wi-Fi networks across your devices, WiFiKeep stores only the data required to operate the service:
          </p>
          <ul className="list-disc pl-6 mt-2 space-y-1 text-slate-400">
            <li><strong className="text-slate-200">Encrypted Wi-Fi credentials:</strong> Network passwords are stored using server-side AES-256-GCM envelope encryption, with each row ID bound as Authenticated Additional Data (AAD).</li>
            <li><strong className="text-slate-200">Account identity:</strong> Your FreeIPA username, display name, and email address.</li>
            <li><strong className="text-slate-200">Registered devices:</strong> Device name, platform, and last sync timestamp.</li>
            <li><strong className="text-slate-200">Billing metadata:</strong> Subscription status and seat count synced through Billama. We do not store full payment card numbers.</li>
          </ul>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">2. Zero Web &amp; Traffic Tracking</h2>
          <p>
            WiFiKeep is not a VPN and does not monitor your browsing activity. We install no browser extensions, inspect zero network traffic, and never sell your personal information.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">3. Product Telemetry</h2>
          <p>
            We use private OpenSnowcat event counting solely for aggregate product events (such as &ldquo;network_created&rdquo; or &ldquo;sync_completed&rdquo;). Telemetry events never contain SSIDs, Wi-Fi passwords, or network traffic data.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">4. Data Deletion &amp; Contact</h2>
          <p>
            You may delete saved networks or remove registered devices at any time inside{" "}
            <a href="https://app.wifikeep.com" className="text-indigo-400 hover:underline">app.wifikeep.com</a>.
            To request complete account and data deletion, contact{" "}
            <a href="mailto:support@wifikeep.com" className="text-indigo-400 hover:underline">support@wifikeep.com</a>.
          </p>
        </section>
      </div>
    </main>
  );
}
