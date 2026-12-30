import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Terms of Service — WiFiKeep",
  description: "Terms governing use of the WiFiKeep synchronization service and team sharing plans.",
};

// DRAFT — PENDING LEGAL REVIEW
export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 sm:px-6 lg:px-8 py-20 text-slate-300">
      <div className="mb-8 rounded-xl border border-amber-500/30 bg-amber-500/10 px-4 py-3 text-xs text-amber-300">
        Draft terms pending final legal review. Questions can be sent to{" "}
        <a href="mailto:support@wifikeep.com" className="underline">support@wifikeep.com</a>.
      </div>

      <h1 className="text-4xl font-black text-white mb-4">Terms of Service</h1>
      <p className="text-sm text-slate-400 mb-10">Effective Date: December 30, 2026</p>

      <div className="space-y-8 text-sm leading-relaxed">
        <section>
          <h2 className="text-xl font-bold text-white mb-2">1. Plans &amp; Billing</h2>
          <p>
            The <strong className="text-white">Personal</strong> plan (1 user, no sharing) is $0.{" "}
            <strong className="text-white">Team Sharing</strong> is billed at $3 per seat per month via Billama with a 2-seat minimum ($6/month — owner plus 1 collaborator). Each additional distinct collaborator consumes one seat.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">2. Acceptable Use</h2>
          <p>
            You may use WiFiKeep only to store and synchronize credentials for Wi-Fi networks you own or are explicitly authorized to access. Unauthorized network access or credential abuse is prohibited and may result in account suspension.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">3. Availability &amp; Cancellation</h2>
          <p>
            We strive to keep WiFiKeep available continuously, but the service is provided &ldquo;as is&rdquo; without uptime guarantees unless covered by a separate enterprise agreement. You may cancel a paid sharing subscription at any time; access continues through the end of the current billing period. Refunds are handled on a case-by-case basis via{" "}
            <a href="mailto:support@wifikeep.com" className="text-indigo-400 hover:underline">support@wifikeep.com</a>.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">4. Limitation of Liability</h2>
          <p>
            To the fullest extent permitted by law, WiFiKeep&rsquo;s total liability for any claim arising out of the service is limited to the fees you paid to WiFiKeep in the twelve (12) months preceding the claim.
          </p>
        </section>

        <section>
          <h2 className="text-xl font-bold text-white mb-2">5. Governing Law</h2>
          <p>
            These terms are governed by the laws of the State of Texas, USA, without regard to conflict-of-law principles (subject to final entity verification during legal review).
          </p>
        </section>
      </div>
    </main>
  );
}
