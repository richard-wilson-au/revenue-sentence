"use client";

import { useState } from "react";

type Screen = "landing" | "input" | "result" | "bridge";

interface TranslationResult {
  revenue_sentence: string;
  evidence_brief: string;
  board_slide: string;
  value_bucket: string;
  you_said: string;
  cfo_hears: string;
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

const COUNTERFACTUAL_OPTIONS = [
  "Project would have been delayed",
  "Costs would have escalated",
  "Regulatory penalty or compliance breach",
  "Reputational damage or media crisis",
  "Approval would have been lost or stalled",
  "Community opposition would have escalated",
  "Executive team would have been blindsided",
  "Key relationship would have deteriorated",
];

const AT_RISK_OPTIONS = [
  { value: "project", label: "A specific project", placeholder: "e.g. Goldfields expansion, $2B" },
  { value: "licence", label: "An operating licence or approval" },
  { value: "community", label: "A community agreement or social licence" },
  { value: "regulatory", label: "A regulatory approval or timeline" },
  { value: "confidence", label: "Board or investor confidence" },
  { value: "reputation", label: "Company reputation or public narrative" },
  { value: "relationship", label: "A critical stakeholder relationship" },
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
          Turn Any Corporate Affairs Activity Into Language Your CFO Would
          Actually Fund.
        </h1>
        <p className="text-lg text-dark-text/70 mb-4 max-w-xl mx-auto leading-relaxed">
          You describe what you did. This tool translates it into a Board-ready
          sentence, shows you what evidence you already have, and gives you a
          slide you can use tomorrow.
        </p>
        <p className="text-base text-dark-text/50 mb-10 max-w-lg mx-auto">
          Four questions. Three outputs. Two minutes.
        </p>
        <button
          onClick={onStart}
          className="bg-tp-orange text-white px-8 py-4 text-lg font-medium rounded-lg hover:bg-tp-orange-hover transition-colors cursor-pointer"
        >
          Translate an Activity
        </button>
        <p className="mt-8 text-sm text-navy-lighter/70 max-w-md mx-auto">
          Built by a former BCG Principal who spent a decade watching brilliant
          CA leaders fail to get funded, because they described their work in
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
  const [step, setStep] = useState(1);
  const [industry, setIndustry] = useState("");
  const [otherIndustry, setOtherIndustry] = useState("");
  const [activityType, setActivityType] = useState("");
  const [activity, setActivity] = useState("");
  const [counterfactual, setCounterfactual] = useState("");
  const [counterfactualDetail, setCounterfactualDetail] = useState("");
  const [atRisk, setAtRisk] = useState("");
  const [atRiskDetail, setAtRiskDetail] = useState("");
  const [evidence, setEvidence] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const step1Valid = industry && activityType;
  const step2Valid = activity.trim().length > 10;
  const step3Valid = counterfactual && atRisk;

  async function handleSubmit() {
    setLoading(true);
    setError("");

    const counterfactualFull = counterfactualDetail
      ? `${counterfactual}: ${counterfactualDetail}`
      : counterfactual;

    const atRiskFull = atRiskDetail
      ? `${atRisk}: ${atRiskDetail}`
      : atRisk;

    try {
      const res = await fetch("/api/translate", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          industry: industry === "Other" ? otherIndustry || "Other" : industry,
          activityType,
          activity,
          counterfactual: counterfactualFull,
          atRisk: atRiskFull,
          evidence: evidence || undefined,
        }),
      });

      if (!res.ok) throw new Error("Translation failed");

      const data = await res.json();
      if (data.error) throw new Error(data.error);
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
        {/* Progress indicator */}
        <div className="flex items-center gap-2 mb-8">
          {[1, 2, 3, 4].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                  s < step
                    ? "bg-navy text-white"
                    : s === step
                      ? "bg-tp-orange text-white"
                      : "bg-gray-200 text-gray-400"
                }`}
              >
                {s < step ? "\u2713" : s}
              </div>
              {s < 4 && (
                <div className={`w-8 h-0.5 ${s < step ? "bg-navy" : "bg-gray-200"}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Context */}
        {step === 1 && (
          <>
            <h2 className="font-heading text-2xl font-bold text-navy mb-2">
              First, some context.
            </h2>
            <p className="text-dark-text/60 mb-6">
              This helps the translation use realistic numbers and language for your sector.
            </p>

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

            <div className="mb-8">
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
                    <div className={`text-sm font-medium ${activityType === type.value ? "text-white" : "text-navy"}`}>
                      {type.label}
                    </div>
                    <div className={`text-xs mt-0.5 ${activityType === type.value ? "text-white/70" : "text-dark-text/40"}`}>
                      {type.detail}
                    </div>
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setStep(2)}
              disabled={!step1Valid}
              className={`w-full py-4 rounded-lg text-lg font-medium transition-colors cursor-pointer ${
                step1Valid ? "bg-tp-orange text-white hover:bg-tp-orange-hover" : "bg-gray-200 text-gray-400 cursor-not-allowed"
              }`}
            >
              Next
            </button>
          </>
        )}

        {/* Step 2: The activity */}
        {step === 2 && (
          <>
            <h2 className="font-heading text-2xl font-bold text-navy mb-2">
              What did you do?
            </h2>
            <p className="text-dark-text/60 mb-6">
              Describe the activity the way you&apos;d tell a colleague. Don&apos;t worry about making it sound impressive.
            </p>

            <textarea
              value={activity}
              onChange={(e) => setActivity(e.target.value)}
              rows={4}
              placeholder={"e.g. Managed the Traditional Owner negotiation for the Goldfields expansion over 8 months. We had to align three different groups, deal with a change in elder leadership mid-process, and get agreement before the wet season deadline or the whole project timeline would slip."}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy mb-8 resize-none"
            />

            <div className="flex gap-3">
              <button
                onClick={() => setStep(1)}
                className="px-6 py-4 rounded-lg text-lg font-medium border border-gray-200 text-dark-text/60 hover:border-navy/30 transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={() => setStep(3)}
                disabled={!step2Valid}
                className={`flex-1 py-4 rounded-lg text-lg font-medium transition-colors cursor-pointer ${
                  step2Valid ? "bg-tp-orange text-white hover:bg-tp-orange-hover" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* Step 3: The counterfactual + stakes */}
        {step === 3 && (
          <>
            <h2 className="font-heading text-2xl font-bold text-navy mb-2">
              What was at stake?
            </h2>
            <p className="text-dark-text/60 mb-6">
              This is where the CFO value lives. The counterfactual, what would have happened without you, is the number your Board needs.
            </p>

            <div className="mb-6">
              <label className="block text-sm font-medium text-navy mb-2">
                What would have happened if you hadn&apos;t done this work?
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {COUNTERFACTUAL_OPTIONS.map((opt) => (
                  <button
                    key={opt}
                    onClick={() => setCounterfactual(opt)}
                    className={`text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                      counterfactual === opt
                        ? "border-navy bg-navy text-white"
                        : "border-gray-200 hover:border-navy/30 text-dark-text/70"
                    }`}
                  >
                    {opt}
                  </button>
                ))}
              </div>
              {counterfactual && (
                <input
                  type="text"
                  value={counterfactualDetail}
                  onChange={(e) => setCounterfactualDetail(e.target.value)}
                  placeholder="Add specifics: how long delayed? How much cost? Which approval?"
                  className="mt-2 w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
                />
              )}
            </div>

            <div className="mb-6">
              <label className="block text-sm font-medium text-navy mb-2">
                What was at risk?
              </label>
              <div className="space-y-2">
                {AT_RISK_OPTIONS.map((opt) => (
                  <button
                    key={opt.value}
                    onClick={() => setAtRisk(opt.label)}
                    className={`w-full text-left px-4 py-3 rounded-lg border text-sm transition-colors cursor-pointer ${
                      atRisk === opt.label
                        ? "border-navy bg-navy text-white"
                        : "border-gray-200 hover:border-navy/30 text-dark-text/70"
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
              {atRisk && (
                <input
                  type="text"
                  value={atRiskDetail}
                  onChange={(e) => setAtRiskDetail(e.target.value)}
                  placeholder="Name it if you can: which project? Approximate $ value? Which approval?"
                  className="mt-2 w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy"
                />
              )}
            </div>

            <div className="flex gap-3">
              <button
                onClick={() => setStep(2)}
                className="px-6 py-4 rounded-lg text-lg font-medium border border-gray-200 text-dark-text/60 hover:border-navy/30 transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={() => setStep(4)}
                disabled={!step3Valid}
                className={`flex-1 py-4 rounded-lg text-lg font-medium transition-colors cursor-pointer ${
                  step3Valid ? "bg-tp-orange text-white hover:bg-tp-orange-hover" : "bg-gray-200 text-gray-400 cursor-not-allowed"
                }`}
              >
                Next
              </button>
            </div>
          </>
        )}

        {/* Step 4: Evidence + submit */}
        {step === 4 && (
          <>
            <h2 className="font-heading text-2xl font-bold text-navy mb-2">
              How do you know it worked?
            </h2>
            <p className="text-dark-text/60 mb-6">
              Optional, but this strengthens the output. Even a rough answer helps.
            </p>

            <textarea
              value={evidence}
              onChange={(e) => setEvidence(e.target.value)}
              rows={3}
              placeholder={"e.g. The agreement was signed before wet season. The project stayed on its original timeline. The community groups have since publicly supported the project."}
              className="w-full px-4 py-3 border border-gray-200 rounded-lg text-sm focus:outline-none focus:border-navy mb-4 resize-none"
            />

            <p className="text-xs text-dark-text/40 mb-8">
              Don&apos;t have evidence yet? That&apos;s fine. The tool will tell you what to look for.
            </p>

            {error && (
              <p className="text-red-600 text-sm mb-4">{error}</p>
            )}

            <div className="flex gap-3">
              <button
                onClick={() => setStep(3)}
                className="px-6 py-4 rounded-lg text-lg font-medium border border-gray-200 text-dark-text/60 hover:border-navy/30 transition-colors cursor-pointer"
              >
                Back
              </button>
              <button
                onClick={handleSubmit}
                disabled={loading}
                className={`flex-1 py-4 rounded-lg text-lg font-medium transition-colors cursor-pointer ${
                  !loading ? "bg-tp-orange text-white hover:bg-tp-orange-hover" : "bg-gray-300 text-gray-500 cursor-not-allowed"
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
          </>
        )}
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
  const [copied, setCopied] = useState<string | null>(null);

  function copyText(text: string, label: string) {
    navigator.clipboard.writeText(text);
    setCopied(label);
    setTimeout(() => setCopied(null), 2000);
  }

  return (
    <div className="flex-1 px-6 py-12">
      <div className="max-w-2xl mx-auto">
        {/* Before/After comparison */}
        <div className="border border-gray-200 rounded-lg overflow-hidden mb-10">
          <div className="grid grid-cols-2">
            <div className="bg-gray-50 px-4 py-3 text-xs font-medium text-dark-text/50 uppercase tracking-wide">
              You said
            </div>
            <div className="bg-light-blue px-4 py-3 text-xs font-medium text-navy/60 uppercase tracking-wide">
              The CFO hears
            </div>
            <div className="px-4 py-4 text-sm text-dark-text/60 border-t border-gray-100">
              &ldquo;{result.you_said}&rdquo;
            </div>
            <div className="px-4 py-4 text-sm text-navy font-medium border-t border-gray-100 bg-light-blue/30">
              &ldquo;{result.cfo_hears}&rdquo;
            </div>
          </div>
        </div>

        {/* 1. The Revenue Sentence */}
        <div className="mb-10">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-heading text-xl font-bold text-navy">
              1. The Revenue Sentence
            </h2>
            <div className="flex items-center gap-2">
              {VALUE_BUCKETS.map((bucket) => (
                <span
                  key={bucket}
                  className={`px-2 py-1 rounded-full text-[10px] font-medium ${
                    result.value_bucket === bucket
                      ? "bg-tp-orange text-white"
                      : "bg-gray-100 text-gray-400"
                  }`}
                >
                  {bucket}
                </span>
              ))}
            </div>
          </div>
          <div className="bg-light-blue border border-navy/10 rounded-xl p-6 relative group">
            <p className="font-heading text-lg leading-relaxed text-navy font-medium italic">
              &ldquo;{result.revenue_sentence}&rdquo;
            </p>
            <button
              onClick={() => copyText(result.revenue_sentence, "sentence")}
              className="absolute top-3 right-3 text-xs text-navy/40 hover:text-navy transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
            >
              {copied === "sentence" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-xs text-dark-text/40 mt-2">
            Paste this into a Board paper, budget submission, or ELT update.
          </p>
        </div>

        {/* 2. The Evidence Brief */}
        <div className="mb-10">
          <h2 className="font-heading text-xl font-bold text-navy mb-3">
            2. The Evidence Brief
          </h2>
          <div className="bg-tp-yellow/10 border border-tp-yellow/20 rounded-xl p-6 relative group">
            <p className="text-sm text-dark-text/70 leading-relaxed whitespace-pre-line">
              {result.evidence_brief}
            </p>
            <button
              onClick={() => copyText(result.evidence_brief, "evidence")}
              className="absolute top-3 right-3 text-xs text-dark-text/30 hover:text-dark-text/60 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
            >
              {copied === "evidence" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-xs text-dark-text/40 mt-2">
            The data you need to make the Revenue Sentence defensible. Most of it you probably already have.
          </p>
        </div>

        {/* 3. The Board Slide */}
        <div className="mb-10">
          <h2 className="font-heading text-xl font-bold text-navy mb-3">
            3. The Board Slide
          </h2>
          <div className="bg-navy rounded-xl p-6 relative group">
            <p className="text-sm text-white/90 leading-relaxed font-medium">
              {result.board_slide}
            </p>
            <button
              onClick={() => copyText(result.board_slide, "slide")}
              className="absolute top-3 right-3 text-xs text-white/30 hover:text-white/60 transition-colors cursor-pointer opacity-0 group-hover:opacity-100"
            >
              {copied === "slide" ? "Copied" : "Copy"}
            </button>
          </div>
          <p className="text-xs text-dark-text/40 mt-2">
            One line for a PowerPoint slide. Fill in the [brackets] with your real numbers.
          </p>
        </div>

        {/* Credibility line */}
        <p className="text-xs text-dark-text/35 mb-10 border-t border-gray-100 pt-6">
          A Head of Corporate Affairs at an ASX-listed resources company told
          us: &ldquo;I&apos;ve reduced the cost of a negotiation by half a
          million dollars, and no one knows about it.&rdquo; These three outputs
          make sure the right people know.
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
          You just translated one activity into Board-ready language. But the
          real shift happens when you do this for every activity your function
          performs, and build a measurement framework the CFO can read quarterly.
        </p>

        <p className="text-dark-text/70 leading-relaxed mb-10">
          That&apos;s what the Eliminate-Automate-Elevate Sprint does in 12
          weeks. It starts with a 45-minute diagnostic where we map your
          function&apos;s activities, identify the ones that matter, and build
          the value vocabulary your Board needs.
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
            Want 5 pre-written revenue sentences?
          </h3>
          <p className="text-sm text-dark-text/60 mb-4">
            Ready-to-use translations for the five most common CA activities in
            mining and energy. Each one includes the Revenue Sentence, Evidence
            Brief, and Board Slide. Drop your email.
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
