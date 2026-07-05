"use client";

import Image from "next/image";
import { useMemo, useState } from "react";

type PersonalityKey =
  | "bold"
  | "social"
  | "wellness"
  | "indulgent"
  | "trendsetter"
  | "realist";

type Personality = {
  key: PersonalityKey;
  icon: string;
  name: string;
  coffee: string;
  tagline: string;
  image: string;
  blurb: string;
};

// Declaration order also breaks ties (earlier wins).
const PERSONALITIES: Personality[] = [
  {
    key: "bold",
    icon: "🔥",
    name: "Bold Adventurer",
    coffee: "Double Espresso",
    tagline: "No half-measures.",
    image: "/coffee/espresso.jpg",
    blurb: "You chase intensity and take life head-on. Your coffee should too.",
  },
  {
    key: "social",
    icon: "🥳",
    name: "Social Butterfly",
    coffee: "Cappuccino",
    tagline: "Better with company.",
    image: "/coffee/cappuccino.jpg",
    blurb: "You come alive around people — coffee is your excuse to gather.",
  },
  {
    key: "wellness",
    icon: "🌿",
    name: "Wellness Seeker",
    coffee: "Oat Milk Cold Brew",
    tagline: "Steady and well.",
    image: "/coffee/cold-brew.jpg",
    blurb: "Balanced, mindful, and calm. Your cup keeps you centered.",
  },
  {
    key: "indulgent",
    icon: "🍫",
    name: "Indulgent Dreamer",
    coffee: "Mocha with Whip",
    tagline: "Treat yourself.",
    image: "/coffee/mocha.jpg",
    blurb: "Life should be savored. Every cup is a little luxury.",
  },
  {
    key: "trendsetter",
    icon: "✨",
    name: "Trendsetter",
    coffee: "Vanilla Sweet Cream Cold Brew",
    tagline: "First to try it.",
    image: "/coffee/iced-coffee.jpg",
    blurb: "Always ahead of the curve — you sip what's next before it's cool.",
  },
  {
    key: "realist",
    icon: "☕",
    name: "No-Nonsense Realist",
    coffee: "Large Black Drip",
    tagline: "Just make it work.",
    image: "/coffee/black-coffee.jpg",
    blurb: "Grounded and efficient. No frills, just good fuel.",
  },
];

const PERSONALITY_MAP: Record<PersonalityKey, Personality> = Object.fromEntries(
  PERSONALITIES.map((p) => [p.key, p])
) as Record<PersonalityKey, Personality>;

type Option = { icon: string; text: string; key: PersonalityKey };
type Question = { theme: string; prompt: string; options: Option[] };

const QUESTIONS: Question[] = [
  {
    theme: "Lifestyle",
    prompt: "It's finally the weekend. Where do we find you?",
    options: [
      { icon: "🥳", text: "Wherever my people are — brunch or a group hang", key: "social" },
      { icon: "✨", text: "The spot everyone just started posting about", key: "trendsetter" },
      { icon: "🍫", text: "Something indulgent — spa, fancy dinner, dessert", key: "indulgent" },
      { icon: "🔥", text: "Chasing something new and a little risky", key: "bold" },
    ],
  },
  {
    theme: "Pop culture",
    prompt: "Pick a movie night:",
    options: [
      { icon: "☕", text: "Whatever's #1 — just press play", key: "realist" },
      { icon: "🔥", text: "A high-stakes action thriller", key: "bold" },
      { icon: "🌿", text: "A calming nature documentary", key: "wellness" },
      { icon: "🥳", text: "A rom-com everyone can quote together", key: "social" },
    ],
  },
  {
    theme: "Abstract",
    prompt: "Choose a vibe:",
    options: [
      { icon: "🍫", text: "Velvet, candlelight, and dark chocolate", key: "indulgent" },
      { icon: "🌿", text: "Morning fog over a green forest", key: "wellness" },
      { icon: "☕", text: "A clean, sunlit empty desk", key: "realist" },
      { icon: "✨", text: "Neon reflections on a rainy city street", key: "trendsetter" },
    ],
  },
  {
    theme: "Lifestyle",
    prompt: "Your ideal trip is:",
    options: [
      { icon: "🔥", text: "Backpacking somewhere off the map", key: "bold" },
      { icon: "☕", text: "A quick, well-planned city break", key: "realist" },
      { icon: "🥳", text: "A group getaway with the whole crew", key: "social" },
      { icon: "🍫", text: "A five-star all-inclusive resort", key: "indulgent" },
    ],
  },
  {
    theme: "Quirky",
    prompt: "You get one superpower:",
    options: [
      { icon: "🌿", text: "Perfect balance — never stressed or tired", key: "wellness" },
      { icon: "🥳", text: "Instant charisma — everyone loves you", key: "social" },
      { icon: "☕", text: "Get anything done in half the time", key: "realist" },
      { icon: "✨", text: "Always know what's about to be cool", key: "trendsetter" },
    ],
  },
  {
    theme: "Pop culture",
    prompt: "Which character energy is most you?",
    options: [
      { icon: "✨", text: "The trendsetting “it” character everyone copies", key: "trendsetter" },
      { icon: "🔥", text: "The daring hero who leaps first", key: "bold" },
      { icon: "🍫", text: "The glamorous scene-stealer", key: "indulgent" },
      { icon: "🌿", text: "The wise, grounded mentor", key: "wellness" },
    ],
  },
];

type Stage = "start" | "quiz" | "results";

type Ranked = { personality: Personality; count: number; percent: number };

function rankResults(answers: PersonalityKey[]): Ranked[] {
  const counts: Record<PersonalityKey, number> = {
    bold: 0,
    social: 0,
    wellness: 0,
    indulgent: 0,
    trendsetter: 0,
    realist: 0,
  };
  answers.forEach((k) => (counts[k] += 1));
  const total = answers.length || 1;

  return PERSONALITIES.map((p) => ({
    personality: p,
    count: counts[p.key],
    percent: Math.round((counts[p.key] / total) * 100),
  }))
    .filter((r) => r.count > 0)
    // Sort by count desc; ties keep PERSONALITIES declaration order (stable sort).
    .sort((a, b) => b.count - a.count);
}

export default function Home() {
  const [stage, setStage] = useState<Stage>("start");
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState<PersonalityKey[]>([]);

  function start() {
    setAnswers([]);
    setCurrent(0);
    setStage("quiz");
  }

  function choose(key: PersonalityKey) {
    const next = [...answers, key];
    setAnswers(next);
    if (current + 1 < QUESTIONS.length) {
      setCurrent(current + 1);
    } else {
      setStage("results");
    }
  }

  function back() {
    if (current === 0) {
      setStage("start");
      return;
    }
    setAnswers(answers.slice(0, -1));
    setCurrent(current - 1);
  }

  // Progress fills as you complete each question.
  const progress = (current / QUESTIONS.length) * 100;

  return (
    <main className="flex-1 w-full flex items-center justify-center px-5 py-10">
      <div className="w-full max-w-2xl">
        {stage === "start" && <StartScreen onStart={start} />}

        {stage === "quiz" && (
          <QuestionCard
            key={current}
            question={QUESTIONS[current]}
            index={current}
            total={QUESTIONS.length}
            progress={progress}
            onChoose={choose}
            onBack={back}
          />
        )}

        {stage === "results" && (
          <ResultsScreen results={rankResults(answers)} onRetake={start} />
        )}
      </div>
    </main>
  );
}

// Dependency-free confetti burst shown when results appear.
function Confetti() {
  const colors = ["#c8895a", "#a9744a", "#e8c9a8", "#6b4a30", "#f0b46b", "#d79f6f"];
  const pieces = useMemo(
    () =>
      Array.from({ length: 80 }, (_, i) => ({
        left: Math.random() * 100,
        delay: Math.random() * 0.5,
        duration: 2.6 + Math.random() * 1.8,
        size: 7 + Math.random() * 8,
        color: colors[i % colors.length],
        round: i % 3 === 0,
      })),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    []
  );

  return (
    <div className="pointer-events-none fixed inset-0 z-50 overflow-hidden" aria-hidden>
      {pieces.map((p, i) => (
        <span
          key={i}
          className="confetti-piece"
          style={{
            left: `${p.left}%`,
            width: `${p.size}px`,
            height: `${p.size}px`,
            backgroundColor: p.color,
            borderRadius: p.round ? "50%" : "2px",
            animationDelay: `${p.delay}s`,
            animationDuration: `${p.duration}s`,
          }}
        />
      ))}
    </div>
  );
}

function StartScreen({ onStart }: { onStart: () => void }) {
  return (
    <div className="animate-pop-in bg-cream border border-[color:var(--border)] rounded-3xl shadow-[0_20px_50px_rgba(120,80,45,0.28)] px-8 py-12 text-center">
      <div className="text-5xl mb-4">☕</div>
      <p className="font-serif italic text-brown mb-2">Six sips to self-discovery</p>
      <h1 className="font-serif font-semibold text-4xl sm:text-5xl text-ink leading-tight mb-4">
        What&apos;s Your Coffee Personality?
      </h1>
      <p className="text-lg text-brown-deep/80 max-w-md mx-auto mb-8">
        Six quick questions. One perfectly-matched cup. Let&apos;s find the coffee
        that&apos;s truly you.
      </p>
      <button
        onClick={onStart}
        className="inline-flex items-center gap-2 bg-brown hover:bg-brown-deep transition-colors text-cream font-semibold text-lg px-8 py-4 rounded-full shadow-lg hover:-translate-y-0.5 active:translate-y-0 duration-150"
      >
        Brew my result →
      </button>
      <p className="text-sm text-brown-deep/50 mt-6">Takes about a minute · no signup</p>
    </div>
  );
}

function QuestionCard({
  question,
  index,
  total,
  progress,
  onChoose,
  onBack,
}: {
  question: Question;
  index: number;
  total: number;
  progress: number;
  onChoose: (key: PersonalityKey) => void;
  onBack: () => void;
}) {
  return (
    <div className="animate-fade-up bg-cream border border-[color:var(--border)] rounded-3xl shadow-[0_20px_50px_rgba(120,80,45,0.28)] px-7 sm:px-9 py-9">
      <div className="flex items-center justify-between mb-3">
        <span className="font-serif italic text-brown">
          Question {index + 1} of {total}
        </span>
        <span className="text-sm font-semibold uppercase tracking-wide text-brown-deep/50">
          {question.theme}
        </span>
      </div>

      <div className="h-2 bg-[color:var(--tan)]/40 rounded-full overflow-hidden mb-7">
        <div
          className="h-full rounded-full bg-gradient-to-r from-caramel to-brown transition-all duration-300"
          style={{ width: `${progress}%` }}
        />
      </div>

      <h2 className="font-serif font-semibold text-2xl sm:text-3xl text-ink leading-snug mb-7">
        {question.prompt}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((opt) => (
          <button
            key={opt.text}
            onClick={() => onChoose(opt.key)}
            className="group flex items-center gap-4 text-left bg-white border border-[color:var(--border)] rounded-2xl px-5 py-4 hover:bg-cream-soft hover:border-tan hover:shadow-[0_8px_18px_rgba(169,116,74,0.22)] hover:-translate-y-0.5 transition-all duration-150"
          >
            <span className="text-2xl shrink-0">{opt.icon}</span>
            <span className="text-[17px] text-brown-deep">{opt.text}</span>
          </button>
        ))}
      </div>

      <button
        onClick={onBack}
        className="mt-6 inline-flex items-center gap-1.5 text-brown-deep/60 hover:text-brown font-medium transition-colors"
      >
        ← {index === 0 ? "Back to start" : "Back"}
      </button>
    </div>
  );
}

function ResultsScreen({
  results,
  onRetake,
}: {
  results: Ranked[];
  onRetake: () => void;
}) {
  const top = results[0];
  const rest = results.slice(1);

  return (
    <div className="animate-fade-up flex flex-col gap-6">
      <Confetti />
      {/* Hero result */}
      <div className="bg-cream border border-[color:var(--border)] rounded-3xl shadow-[0_20px_50px_rgba(120,80,45,0.28)] overflow-hidden">
        <div className="relative h-56 w-full overflow-hidden">
          <Image
            src={top.personality.image}
            alt={top.personality.coffee}
            fill
            priority
            sizes="(max-width: 768px) 100vw, 640px"
            className="object-cover ken-burns"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/45 to-transparent" />
          <span className="absolute top-4 left-4 bg-cream/90 text-brown-deep font-semibold text-sm px-3 py-1 rounded-full">
            You&apos;re {top.percent}% this
          </span>
        </div>
        <div className="px-8 py-8 text-center">
          <div className="text-4xl mb-2">{top.personality.icon}</div>
          <p className="font-serif italic text-brown mb-1">You are a</p>
          <h1 className="font-serif font-bold text-3xl sm:text-4xl text-ink mb-3">
            {top.personality.name}
          </h1>
          <p className="text-brown-deep/80 max-w-md mx-auto mb-5">
            {top.personality.blurb}
          </p>
          <div className="inline-block bg-white border border-[color:var(--border)] rounded-2xl px-6 py-4">
            <p className="text-sm uppercase tracking-wide text-brown-deep/50 mb-1">
              Your coffee
            </p>
            <p className="font-serif font-semibold text-xl text-ink">
              {top.personality.coffee}
            </p>
            <p className="font-serif italic text-brown">
              &ldquo;{top.personality.tagline}&rdquo;
            </p>
          </div>
        </div>
      </div>

      {/* The rest of the blend */}
      {rest.length > 0 && (
        <div className="bg-cream border border-[color:var(--border)] rounded-3xl shadow-[0_12px_30px_rgba(120,80,45,0.18)] px-7 py-7">
          <h2 className="font-serif font-semibold text-xl text-ink mb-5 text-center">
            The rest of your blend
          </h2>
          <div className="flex flex-col gap-4">
            {rest.map((r) => (
              <div key={r.personality.key} className="flex items-center gap-4">
                <div className="relative h-14 w-14 shrink-0 rounded-xl overflow-hidden border border-[color:var(--border)]">
                  <Image
                    src={r.personality.image}
                    alt={r.personality.coffee}
                    fill
                    sizes="56px"
                    className="object-cover"
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-baseline justify-between gap-2">
                    <p className="font-semibold text-ink truncate">
                      {r.personality.icon} {r.personality.name}
                    </p>
                    <span className="font-serif font-semibold text-brown shrink-0">
                      {r.percent}%
                    </span>
                  </div>
                  <div className="h-1.5 bg-[color:var(--tan)]/40 rounded-full overflow-hidden mt-1.5">
                    <div
                      className="h-full rounded-full bg-gradient-to-r from-caramel to-brown"
                      style={{ width: `${r.percent}%` }}
                    />
                  </div>
                  <p className="text-sm text-brown-deep/60 mt-1">
                    {r.personality.coffee}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      <button
        onClick={onRetake}
        className="self-center bg-brown hover:bg-brown-deep transition-colors text-cream font-semibold px-8 py-3.5 rounded-full shadow-lg hover:-translate-y-0.5 active:translate-y-0 duration-150"
      >
        ↺ Retake quiz
      </button>
    </div>
  );
}
