"use client";

import { useState } from "react";

type Screen = "landing" | "input" | "result" | "bridge";

interface TranslationResult {
  revenue_sentence: string;
  value_bucket: string;
  you_said: string;
  cfo_hears: string;
  confidence_note: string;
}

const INDUSTRIES = [
  "Mining (gold, iron ore, base metals, critical minerals)",
  "Oil & Gas (upstream, midstream, LNG)",
  "Energy (renewables, utilities, power generation)",
  "Resources (diversified, services)",
];

const ACTIVITY_TYPES = [
  {
    value: "Government Relations",
    label: "Government Relations",
    detail: "Regulatory approvals, ministerial engagement, policy submissions",
  },
  {
    value: "Community & Stakeholder Engagement",
    label: "Community & Stakeholder Engagement",
    detail:
      "Traditional Owner negotiations, community investment, social licence",
  },
  {
    value: "Communications",
    label: "Communications",
    detail: "Media management, crisis response, internal comms, reputation",
  },
  {
    value: "ESG & Sustainability",
    label: "ESG & Sustainability",
    detail: "ESG reporting, climate disclosure, sustainability strategy",
  },
  {
    value: "Cross-functional / Strategic",
    label: "Cross-functional / Strategic",
    detail: "Executive integration, Board advisory, function-wide",
  },
];

const VALUE_BUCKETS = [
  "Revenue Enabled",
  "Costs Avoided",
  "Strategic Value Created",
];

function Header() {
  return (
    <header className="bg-navy text-white py-4 px-6">
      <div className="max-w-3xl mx-auto flex items-center justify-between">
        <div className="text-sm font-medium font-heading tracking-wide opacity-90">
          Transformation Partners
        </div>
        <div className="text-xs opacity-60">
          transformationpartners.com.au
        </div>
      </div>
    </header>
  );
}

function Footer() {
  return (
    <footer className="bg-navy text-white/50 py-4 px-6 mt-auto text-xs text-center">
      Built by Transformation Partners | transformationpartners.com.au
    </footer>
  );
}

function LandingScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="flex-1 flex items-center justify-center px-6 py-16 bg-light-blue">
      <div className="max-w-2xl text-center">
        <h1 className="font-heading text-3xl md:text-4xl font-bold text-navy leading-tight mb-6">
          Turn Any Corporate Affairs Activity Into a Sentence Your CFO Would
          Actually Read.
        </h1>
        <p className="text-lg text-dark-text/70 mb-10 max-w-xl mx-auto leading-relaxed">
          Most CA leaders describe what they do. The CFO wants to know what the
          business receives. This tool makes the translation in 30 seconds.
        </p>
        <button
          onClick={onStart}
          className="bg-tp-orange text-white px-8 py-4 text-lg font-medium rounded-lg hover:bg-tp-orange-hover transition-colors cursor-pointer"
        >
          Translate an Activity
        </button>
        <p className="mt-8 text-sm text-navy-lighter/70 max-w-md mx-auto">
          Built by a former BCG Principal who spent a decade watching brilliant
          CA leaders fail to get funded — because they described their work in
          the wrong language.
        </p>
      </div>
    </div>
  );
}

function InputScreen({
  onTranslate,
}: {
  onTranslate: (result: TranslationResult) => void;
}) {
  const [industry, setIndustry] = useState("");
  const [otherIndustry, setOtherIndustry] = useState("");
  const [activityType, setActivityType] = useState("");
  const [activity, setActivity] = useState("");
  const [projectValue, setProjectValue] = useState("");
  const [timelineImpact, setTimelineImpact] = useState("");
  const [showContext, setShowContext] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const isValid = industry && activityType && activity.trim().length > 10;

  async function handleSubmit() {
    if (!isValid) return;
    setLoading(true);
    setError("");

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: industry === "Other" ? otherIndustry || "Other" : industry,
          activityType,
          activity,
          projectValue: projectValue || undefined,
          timelineImpact: timelineImpact || undefined,
        }),
      });

      if (!res.ok) {
        throw new Error("Translation failed");
      }

      const data = await res.json();
      onTranslate(data);
    } catch {
      setError("Something went wrong. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex-1 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-heading text-2xl font-bold text-navy mb-2">
          Describe one activity.
        </h2>
        <p className="text-dark-text/60 mb-8">
          Pick something your function did recently that you&apos;re proud of
          but struggle to quantify.
        </p>

        {/* Industry */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-navy mb-2">
            Your industry
          </label>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                onClick={() => setIndustry(ind)}
                className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                  industry === ind
                    ? "border-navy bg-navy text-white"
                    : "border-gray-200 hover:border-navy/30 text-dark-text/70"
                }`}
              >
                {ind}
              </button>
            ))}
            <button
              onClick={() => setIndustry("Other")}
              className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                industry === "Other"
                  ? "border-navy bg-navy text-white"
                  : "border-gray-200 hover:border-navy/30 text-dark-text/70"
              }`}
            >
              Other
            </button>
          </div>
          {industry === "Other" && (
            <input
              type="text"
              value={otherIndustry}
              onChange={(e) => setOtherIndustry(e.target.value)}
              placeholder="Your industry"
              className="mt-2 w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
            />
          )}
        </div>

        {/* Activity Type */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-navy mb-2">
            Type of activity
          </label>
          <div className="space-y-2">
            {ACTIVITY_TYPES.map((type) => (
              <button
                key={type.value}
                onClick={() => setActivityType(type.value)}
                className={`w-full text-left px-4 py-3 rounded-lg border transition-colors cursor-pointer ${
                  activityType === type.value
                    ? "border-navy bg-navy text-white"
                    : "border-gray-200 hover:border-navy/30"
                }`}
              >
                <div
                  className={`text-sm font-medium ${activityType === type.value ? "text-white" : "text-navy"}`}
                >
                  {type.label}
                </div>
                <div
                  className={`text-xs mt-0.5 ${activityType === type.value ? "text-white/70" : "text-dark-text/40"}`}
                >
                  {type.detail}
                </div>
              </button>
            ))}
          </div>
        </div>

        {/* Activity Description */}
        <div className="mb-6">
          <label className="block text-sm font-medium text-navy mb-2">
            Describe the activity in one sentence
          </label>
          <input
            type="text"
            value={activity}
            onChange={(e) => setActivity(e.target.value)}
            placeholder="e.g. Managed the Traditional Owner negotiation for the Goldfields expansion"
            className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
          />
        </div>

        {/* Optional Context */}
        <div className="mb-8">
          <button
            onClick={() => setShowContext(!showContext)}
            className="text-sm text-tp-orange hover:text-tp-orange-hover transition-colors cursor-pointer"
          >
            {showContext ? "- Hide" : "+ Add"} context (improves the output)
          </button>
          {showContext && (
            <div className="mt-3 space-y-3 pl-4 border-l-2 border-tp-yellow/40">
              <div>
                <label className="block text-xs text-dark-text/50 mb-1">
                  Approximate $ value of the project or asset involved
                </label>
                <input
                  type="text"
                  value={projectValue}
                  onChange={(e) => setProjectValue(e.target.value)}
                  placeholder="$2B"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
                />
              </div>
              <div>
                <label className="block text-xs text-dark-text/50 mb-1">
                  Approximate timeline impact if this work hadn&apos;t been done
                </label>
                <input
                  type="text"
                  value={timelineImpact}
                  onChange={(e) => setTimelineImpact(e.target.value)}
                  placeholder="6 months delay"
                  className="w-full px-4 py-2 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
                />
              </div>
            </div>
          )}
        </div>

        {error && (
          <p className="text-red-600 text-sm mb-4">{error}</p>
        )}

        <button
          onClick={handleSubmit}
          disabled={!isValid || loading}
          className={`w-full py-4 rounded-lg text-lg font-medium transition-colors cursor-pointer ${
            isValid && !loading
              ? "bg-tp-orange text-white hover:bg-tp-orange-hover"
              : "bg-gray-200 text-gray-400 cursor-not-allowed"
          }`}
        >
          {loading ? (
            <span style={{ animation: "pulse-subtle 1.5s ease-in-out infinite" }}>
              Translating...
            </span>
          ) : (
            "Translate It"
          )}
        </button>
      </div>
    </div>
  );
}

function ResultScreen({
  result,
  onContinue,
  onTranslateAnother,
}: {
  result: TranslationResult;
  onContinue: () => void;
  onTranslateAnother: () => void;
}) {
  return (
    <div className="flex-1 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-heading text-2xl font-bold text-navy mb-8">
          Your Revenue Sentence
        </h2>

        {/* The translated sentence */}
        <div className="bg-light-blue border border-navy/10 rounded-xl p-6 md:p-8 mb-8">
          <p className="font-heading text-lg md:text-xl leading-relaxed text-navy font-medium italic">
            &ldquo;{result.revenue_sentence}&rdquo;
          </p>
        </div>

        {/* Value bucket indicators */}
        <div className="flex flex-wrap gap-2 mb-8">
          {VALUE_BUCKETS.map((bucket) => (
            <span
              key={bucket}
              className={`px-3 py-1.5 rounded-full text-xs font-medium ${
                result.value_bucket === bucket
                  ? "bg-tp-orange text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              {bucket}
            </span>
          ))}
        </div>

        {/* Comparison table */}
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-8">
          <div className="grid grid-cols-2">
            <div className="bg-light-blue px-4 py-3 text-xs font-medium text-navy/60 uppercase tracking-wide">
              You said
            </div>
            <div className="bg-light-blue px-4 py-3 text-xs font-medium text-navy/60 uppercase tracking-wide">
              The CFO hears
            </div>
            <div className="px-4 py-4 text-sm text-dark-text/60 border-t border-gray-100">
              &ldquo;{result.you_said}&rdquo;
            </div>
            <div className="px-4 py-4 text-sm text-navy font-medium border-t border-gray-100">
              &ldquo;{result.cfo_hears}&rdquo;
            </div>
          </div>
        </div>

        {/* Confidence note */}
        <div className="bg-tp-yellow/10 border border-tp-yellow/20 rounded-lg px-4 py-3 mb-8">
          <p className="text-xs text-dark-text/60">
            <span className="font-medium text-dark-text/80">
              To make this Board-ready:
            </span>{" "}
            {result.confidence_note}
          </p>
        </div>

        {/* Credibility line */}
        <p className="text-xs text-dark-text/40 mb-10">
          A Head of Corporate Affairs at an ASX-listed resources company told
          us: &ldquo;I&apos;ve reduced the cost of a negotiation by half a
          million dollars, and no one knows about it.&rdquo; This tool fixes
          that.
        </p>

        {/* CTAs */}
        <div className="flex flex-col sm:flex-row gap-3">
          <button
            onClick={onContinue}
            className="flex-1 bg-tp-orange text-white py-3 px-6 rounded-lg font-medium hover:bg-tp-orange-hover transition-colors cursor-pointer text-center"
          >
            What next?
          </button>
          <button
            onClick={onTranslateAnother}
            className="flex-1 border border-navy text-navy py-3 px-6 rounded-lg font-medium hover:bg-navy hover:text-white transition-colors cursor-pointer text-center"
          >
            Translate another activity
          </button>
        </div>
      </div>
    </div>
  );
}

function BridgeScreen({
  onTranslateAnother,
}: {
  onTranslateAnother: () => void;
}) {
  const [email, setEmail] = useState("");
  const [emailSent, setEmailSent] = useState(false);
  const [emailError, setEmailError] = useState("");
  const [submitting, setSubmitting] = useState(false);

  async function handleEmailSubmit() {
    if (!email.includes("@")) {
      setEmailError("Please enter a valid email address.");
      return;
    }
    setSubmitting(true);
    setEmailError("");

    try {
      const res = await fetch("/api/capture-email", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email }),
      });

      if (!res.ok) throw new Error("Failed");
      setEmailSent(true);
    } catch {
      setEmailError("Something went wrong. Please try again.");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="flex-1 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        <h2 className="font-heading text-2xl font-bold text-navy mb-4">
          That&apos;s one activity. Your function does dozens.
        </h2>

        <p className="text-dark-text/70 leading-relaxed mb-4">
          If translating one sentence changed how you think about your work,
          imagine what happens when you translate your entire function into
          language the Board can fund, protect, and promote.
        </p>

        <p className="text-dark-text/70 leading-relaxed mb-10">
          That&apos;s what the Eliminate-Automate-Elevate Sprint does in 12
          weeks. It starts with a 45-minute diagnostic where we map every
          activity your function performs and translate the ones that matter into
          the value language your CFO needs.
        </p>

        {/* Primary CTA */}
        <a
          href="mailto:richard@transformationpartners.com.au?subject=Revenue%20Sentence%20%E2%80%94%2045-Minute%20Diagnostic&body=Hi%20Richard%2C%0A%0AI%20used%20the%20Revenue%20Sentence%20tool%20and%20I%E2%80%99d%20like%20to%20explore%20a%2045-minute%20diagnostic%20for%20my%20function.%0A%0A"
          className="block w-full bg-tp-orange text-white py-4 px-6 rounded-lg font-medium hover:bg-tp-orange-hover transition-colors text-center mb-3"
        >
          Book a 45-Minute Diagnostic
        </a>

        {/* Secondary CTA */}
        <button
          onClick={onTranslateAnother}
          className="block w-full border border-navy text-navy py-3 px-6 rounded-lg font-medium hover:bg-navy hover:text-white transition-colors cursor-pointer text-center mb-12"
        >
          Translate Another Activity
        </button>

        {/* Email capture */}
        <div className="border-t border-gray-200 pt-8">
          <h3 className="font-heading text-lg font-semibold text-navy mb-2">
            Want 5 more revenue sentences?
          </h3>
          <p className="text-sm text-dark-text/60 mb-4">
            Pre-written translations for the five most common CA activities in
            mining and energy. Drop your email.
          </p>

          {emailSent ? (
            <div className="bg-light-blue border border-navy/10 rounded-lg px-4 py-3">
              <p className="text-sm text-navy font-medium">
                Sent. Check your inbox.
              </p>
            </div>
          ) : (
            <div className="flex gap-2">
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="you@company.com"
                className="flex-1 px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
                onKeyDown={(e) => e.key === "Enter" && handleEmailSubmit()}
              />
              <button
                onClick={handleEmailSubmit}
                disabled={submitting}
                className="bg-tp-orange text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-tp-orange-hover transition-colors cursor-pointer whitespace-nowrap"
              >
                {submitting ? "Sending..." : "Send them to me"}
              </button>
            </div>
          )}
          {emailError && (
            <p className="text-red-600 text-xs mt-2">{emailError}</p>
          )}
        </div>
      </div>
    </div>
  );
}

export default function Home() {
  const [screen, setScreen] = useState<Screen>("landing");
  const [result, setResult] = useState<TranslationResult | null>(null);

  function handleTranslationResult(data: TranslationResult) {
    setResult(data);
    setScreen("result");
  }

  function handleTranslateAnother() {
    setResult(null);
    setScreen("input");
  }

  return (
    <>
      <Header />
      <main className="flex-1 flex flex-col">
        {screen === "landing" && (
          <LandingScreen onStart={() => setScreen("input")} />
        )}
        {screen === "input" && (
          <InputScreen onTranslate={handleTranslationResult} />
        )}
        {screen === "result" && result && (
          <ResultScreen
            result={result}
            onContinue={() => setScreen("bridge")}
            onTranslateAnother={handleTranslateAnother}
          />
        )}
        {screen === "bridge" && (
          <BridgeScreen onTranslateAnother={handleTranslateAnother} />
        )}
      </main>
      <Footer />
    </>
  );
}
