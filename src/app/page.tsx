import type { Metadata, Viewport } from "next";
import Image, { type StaticImageData } from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";
import "./landing.css";
import { ThemeScript } from "@/components/theme-script";
import { ThemeSwitch } from "@/components/theme-switch";
import { LandingMotion } from "@/components/landing-motion";

import icon from "./_shots/icon.png";
import workout from "./_shots/workout.jpg";
import cardio from "./_shots/cardio.jpg";
import food from "./_shots/food.jpg";
import sleep from "./_shots/sleep.jpg";
import habits from "./_shots/habits.jpg";
import month from "./_shots/month.jpg";
import week from "./_shots/week.jpg";
import watchRun from "./_shots/watch-run.png";
import watchControls from "./_shots/watch-controls.png";
import watchFeel from "./_shots/watch-feel.png";

const APP_STORE = "https://apps.apple.com/app/id6838613980";
const BADGE = "https://toolbox.marketingtools.apple.com/api/v2/badges/download-on-the-app-store/black/en-us";

const title = "Siwen: one calm plan for training, food, sleep and habits";
const description =
  "Siwen puts your workouts, food, fasting, sleep and habits on one calm daily plan, on iPhone and Apple Watch. Everything you track is free. No ads, and synced data stays in the EU.";

export const metadata: Metadata = {
  title: { absolute: title },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Siwen",
    title,
    description,
    locale: "en",
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
  itunes: { appId: "6838613980" },
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#f2f2f7" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  colorScheme: "light dark",
};

function StoreBadge() {
  return (
    <a className="lp-badge" href={APP_STORE} aria-label="Download Siwen on the App Store">
      {/* Apple's official badge artwork, served by Apple's marketing tools. */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={BADGE} alt="" width={160} height={53} />
    </a>
  );
}

function Phone({
  src,
  alt,
  sizes,
  preload = false,
  className = "",
}: {
  src: StaticImageData;
  alt: string;
  sizes: string;
  preload?: boolean;
  className?: string;
}) {
  return (
    <div className={`lp-phone ${className}`}>
      <Image
        src={src}
        alt={alt}
        sizes={sizes}
        placeholder="blur"
        preload={preload}
        loading={preload ? "eager" : "lazy"}
        quality={80}
      />
    </div>
  );
}

type Point = { text: ReactNode; pro?: boolean };

type Story = {
  id: string;
  tone: string;
  kicker: string;
  title: string;
  lead: ReactNode;
  points: Point[];
  image: StaticImageData;
  alt: string;
};

const stories: Story[] = [
  {
    id: "strength",
    tone: "strength",
    kicker: "Strength",
    title: "Workouts that keep up with you",
    lead: "A weekly plan built around your goal, your equipment and any injuries. The weight goes up when you're ready, with lighter weeks when you need them.",
    points: [
      { text: "718 exercises with how-tos, or add your own" },
      { text: "8-week programs: Strength basics and First pull-up" },
      { text: "Log sets, rest and heart rate on your Apple Watch" },
      {
        text: "An AI coach reviews each session against your history and tunes exercises, sets, reps and weights",
        pro: true,
      },
    ],
    image: workout,
    alt: "A Full Body workout in Siwen with the exercises, sets, reps and weights for each superset.",
  },
  {
    id: "cardio",
    tone: "cardio",
    kicker: "Runs and cardio",
    title: "Runs with a plan and a voice",
    lead: "Pick from 16 cardio types. Outdoor runs, walks, rides and hikes get GPS, voice cues, Lock Screen controls and a Live Activity.",
    points: [
      { text: "Plans for your first 5 km, a first 10 km or a faster 5K" },
      { text: "Active calories estimated step by step, or taken from your Apple Watch" },
      { text: "Guided warm-ups and mobility" },
    ],
    image: cardio,
    alt: "Siwen's Cardio screen: today's pick of run intervals, running plans, and outdoor run and walk workouts.",
  },
  {
    id: "food",
    tone: "food",
    kicker: "Food and fasting",
    title: "Snap a plate. See what's in it.",
    lead: "Search foods or scan a barcode, and see your calories, macros and a daily nutrition score. With Siwen Pro, snap a photo of your plate or describe a meal, and get each food with its amount, calories and nutrients.",
    points: [
      { text: "Recipes, macros, micronutrients and a nutrition score" },
      { text: "Fasting plans with a ring and an eating window" },
      { text: "AI meal scans from a photo or a few words", pro: true },
    ],
    image: food,
    alt: "Siwen's Calories screen: carbs, fat, protein, fiber, sugar and sodium against daily goals, and calories eaten today.",
  },
  {
    id: "sleep",
    tone: "sleep",
    kicker: "Sleep and recovery",
    title: "Wake up to how you slept",
    lead: "Siwen reads your sleep, HRV and resting heart rate from Apple Health and shows a readiness score from 0 to 100, compared with your own last 30 days.",
    points: [
      { text: "No watch at night? Log your sleep by hand" },
      { text: "A wake-up alarm" },
      { text: "An AI reading of your sleep, heart and training", pro: true },
      { text: "A short briefing on your day, morning and evening", pro: true },
    ],
    image: sleep,
    alt: "Siwen's Sleep screen: 8 hours 46 minutes in bed, 6 hours 29 minutes asleep, and a readiness score of 55.",
  },
  {
    id: "habits",
    tone: "habit",
    kicker: "Habits",
    title: "Habits that tick themselves off",
    lead: "Reminders, timers and habits to avoid, plus habits that complete themselves from Apple Health, like steps or exercise minutes.",
    points: [
      { text: "Tick off habits from the Home Screen or with Siri" },
      { text: "Water, weight and body measurements" },
      { text: "Progress photos that stay on your iPhone" },
    ],
    image: habits,
    alt: "Siwen's Habits screen with streaks and a tick for each day of the week.",
  },
];

const faqs: { q: string; a: ReactNode }[] = [
  {
    q: "Is Siwen free?",
    a: (
      <>
        Yes. Siwen is free to download, and everything you track is free: workouts, runs, food, fasting, sleep,
        habits, widgets, the Apple Watch app, Apple Health, sync and export. Siwen Pro is an optional subscription
        that adds the AI features and your full history beyond the last 7 days.
      </>
    ),
  },
  {
    q: "What do I need?",
    a: (
      <>
        An iPhone with iOS 17 or later (widgets and Live Activities need iOS 18). An Apple Watch with watchOS 10 or
        later is optional: the Watch app works alongside the iPhone app for your sets, runs, habits and sleep.
      </>
    ),
  },
  {
    q: "Do I need an account?",
    a: (
      <>
        No. Without an account, what you log stays on your iPhone and Apple Watch. Create a Siwen account only if you
        want your data synced and backed up.
      </>
    ),
  },
  {
    q: "Where is my data stored?",
    a: (
      <>
        On your iPhone. If you create an account, your data is synced to a server in the EU. Progress photos never
        leave the iPhone you added them on. There are no ads and no tracking, and the optional analytics count which
        features are used, never what you log. The{" "}
        <Link href="/privacy">privacy policy</Link> has the details.
      </>
    ),
  },
  {
    q: "Does Siwen work with Apple Health?",
    a: (
      <>
        Yes, if you allow it. Siwen reads things like your sleep, workouts, calories burned, HRV and resting heart
        rate, and saves your workouts and meals there, so you type less. You choose what it can see in the Health
        app.
      </>
    ),
  },
  {
    q: "Can I bring my history from another app?",
    a: (
      <>
        Yes. You can import a CSV export from apps such as Hevy, Strong, MyFitnessPal or Cronometer, and you can
        export your own data from Siwen at any time as CSV or JSON.
      </>
    ),
  },
  {
    q: "How do I cancel Siwen Pro?",
    a: (
      <>
        Siwen Pro is billed monthly or yearly through your Apple Account and renews automatically. Cancel it at least
        24 hours before the end of the period in your Apple Account settings, under Subscriptions.
      </>
    ),
  },
  {
    q: "Is Siwen medical advice?",
    a: (
      <>
        No. Siwen is not a medical device. Readiness scores, calorie figures and AI readings are estimates to help you
        plan your day, not a diagnosis. Ask your doctor before changing how you eat, fast or train.
      </>
    ),
  },
  {
    q: "Which languages does Siwen speak?",
    a: <>English, German, Spanish, French and Portuguese (Portugal).</>,
  },
];

export default function Home() {
  return (
    <div className="lp">
      <ThemeScript />
      <a className="lp-skip" href="#main">
        Skip to content
      </a>

      <header className="lp-header">
        <div className="lp-header-inner">
          <a className="lp-brand" href="#top" aria-label="Siwen, back to top">
            <Image src={icon} alt="" width={32} height={32} className="lp-brand-icon" />
            <span>Siwen</span>
          </a>
          <nav className="lp-nav" aria-label="Page">
            <a href="#features">Features</a>
            <a href="#pro">Pro</a>
            <a href="#privacy">Privacy</a>
            <a href="#faq">FAQ</a>
          </nav>
          <a className="lp-get" href={APP_STORE}>
            Get the app
          </a>
        </div>
      </header>

      <main id="main">
        <section id="top" className="lp-hero" aria-labelledby="hero-title">
          <div className="lp-hero-glow" aria-hidden="true" />
          <div className="lp-hero-text">
            <p className="lp-eyebrow">For iPhone and Apple Watch</p>
            <h1 id="hero-title" className="lp-hero-title">
              Your <span className="lp-c-strength">training</span>, <span className="lp-c-food">food</span>,{" "}
              <span className="lp-c-fast">fasting</span>, <span className="lp-c-sleep">sleep</span> and{" "}
              <span className="lp-c-habit">habits</span>, in one calm daily plan.
            </h1>
            <p className="lp-hero-lead">
              Siwen puts everything you track on one Today screen, so you open one app instead of five. Everything you
              track is free.
            </p>
            <div className="lp-hero-cta">
              <StoreBadge />
              <p className="lp-hero-note">Free download. Siwen Pro adds the AI.</p>
            </div>
          </div>
          <div className="lp-hero-art">
            <Phone
              src={habits}
              className="lp-hero-side lp-hero-left"
              sizes="(min-width: 900px) 250px, 34vw"
              alt="Siwen's Habits screen: a sleep habit on a 6-day streak, strength and cardio goals for the week, and water."
            />
            <Phone
              src={workout}
              className="lp-hero-main"
              sizes="(min-width: 900px) 300px, 44vw"
              preload
              alt="A Full Body workout in Siwen: six exercises in supersets with sets, reps and weights, and a Start workout button."
            />
            <Phone
              src={sleep}
              className="lp-hero-side lp-hero-right"
              sizes="(min-width: 900px) 250px, 34vw"
              alt="Siwen's Sleep screen: time in bed and asleep from Apple Health, and a readiness score with HRV and resting heart rate."
            />
          </div>
        </section>

        <ul className="lp-facts" aria-label="At a glance">
          <li>All tracking free</li>
          <li>No ads, no tracking</li>
          <li>Synced in the EU</li>
          <li>Works with Apple Health</li>
          <li>5 languages</li>
        </ul>

        <section id="features" className="lp-section" aria-labelledby="features-title">
          <div className="lp-section-head">
            <p className="lp-kicker">Features</p>
            <h2 id="features-title" className="lp-h2">
              One app instead of five.
            </h2>
            <p className="lp-section-lead">
              Your workout, meals, fast, sleep and habits sit on one timeline, with widgets for each and an app on your
              wrist.
            </p>
          </div>

          {/* Strength to Habits: the text scrolls past while one phone stays put and changes screen (landing-motion.tsx). */}
          <div className="lp-story" id="story">
            <div className="lp-story-steps">
              {stories.map((story, index) => (
                <section
                  key={story.id}
                  id={story.id}
                  className={`lp-story-step lp-tone-${story.tone}`}
                  aria-labelledby={`${story.id}-title`}
                  data-index={index}
                >
                  <div className="lp-feature-text">
                    <p className="lp-kicker">{story.kicker}</p>
                    <h3 id={`${story.id}-title`} className="lp-feature-title">
                      {story.title}
                    </h3>
                    <p className="lp-feature-lead">{story.lead}</p>
                    <ul className="lp-points">
                      {story.points.map((point, pointIndex) => (
                        <li key={pointIndex}>
                          <span>{point.text}</span>
                          {point.pro ? <span className="lp-pro-tag">Pro</span> : null}
                        </li>
                      ))}
                    </ul>
                  </div>
                </section>
              ))}
            </div>
            <div className="lp-story-stage">
              <div className="lp-story-sticky">
                {stories.map((story) => (
                  <div key={story.id} className={`lp-story-glow lp-tone-${story.tone}`} aria-hidden="true" />
                ))}
                <div className="lp-phone lp-story-phone">
                  <div className="lp-story-screens">
                    {stories.map((story, index) => (
                      // Explicit order: Safari can otherwise paint a scaled screen above the one sliding over it.
                      <div key={story.id} className="lp-story-screen" style={{ zIndex: index + 1 }}>
                        <Image
                          src={story.image}
                          alt={story.alt}
                          sizes="(min-width: 720px) 300px, 40vw"
                          placeholder="blur"
                          quality={80}
                        />
                        {/* Darkens the screen as the next one covers it; opacity would let older screens show through. */}
                        <span className="lp-story-shade" />
                      </div>
                    ))}
                  </div>
                </div>
                <ol className="lp-story-dots" aria-hidden="true">
                  {stories.map((story) => (
                    <li key={story.id} className={`lp-story-dot lp-tone-${story.tone}`} />
                  ))}
                </ol>
              </div>
            </div>
          </div>

          <section id="watch" className="lp-watch lp-tone-cardio" aria-labelledby="watch-title">
            <div className="lp-feature-text">
              <p className="lp-kicker">Apple Watch</p>
              <h3 id="watch-title" className="lp-feature-title">
                Your workout on your wrist
              </h3>
              <p className="lp-feature-lead">
                Log your sets with a rest timer and heart rate, start a run, tick off habits and see last night&apos;s
                sleep, right from your wrist.
              </p>
            </div>
            <div className="lp-watch-row">
              {[
                { src: watchRun, alt: "A run on Apple Watch: time, distance, pace, heart rate and calories." },
                { src: watchControls, alt: "Run controls on Apple Watch to pause, lock or end the run." },
                { src: watchFeel, alt: "After a run, Apple Watch asks how it felt." },
              ].map((shot) => (
                <div className="lp-watch-face" key={shot.alt}>
                  <Image src={shot.src} alt={shot.alt} sizes="(min-width: 900px) 208px, 30vw" />
                </div>
              ))}
            </div>
          </section>
        </section>

        <section id="pro" className="lp-section lp-pro" aria-labelledby="pro-title">
          <div className="lp-pro-card">
            <div className="lp-pro-text">
              <p className="lp-kicker">Siwen Pro</p>
              <h2 id="pro-title" className="lp-h2">
                The AI, when you want it.
              </h2>
              <p className="lp-section-lead">
                Everything you track stays free. Siwen Pro is an optional subscription for the extras.
              </p>
              <ul className="lp-pro-list">
                <li>
                  <strong>AI meal scans.</strong> Snap a plate or describe a meal, and get each food with its amount,
                  calories and nutrients.
                </li>
                <li>
                  <strong>Workout coach.</strong> An AI reviews each strength session against your history and tunes
                  exercises, sets, reps and weights.
                </li>
                <li>
                  <strong>Sleep and recovery.</strong> An AI reading of your sleep, heart and training.
                </li>
                <li>
                  <strong>Daily briefing.</strong> Your day in a few lines, morning and evening.
                </li>
                <li>
                  <strong>Your full history.</strong> Weeks, months and years of trends. Free shows the last 7 days,
                  and nothing is ever deleted.
                </li>
              </ul>
              <p className="lp-fine">
                Monthly or yearly, billed through your Apple Account. See the prices in the App Store. Every AI feature
                is off until you turn it on.
              </p>
            </div>
            <div className="lp-pro-art">
              <Phone
                src={week}
                className="lp-pro-back"
                sizes="(min-width: 900px) 240px, 40vw"
                alt="Siwen's History for a week: 61% of your goals, with sleep, burned, fast and habits."
              />
              <Phone
                src={month}
                className="lp-pro-front"
                sizes="(min-width: 900px) 260px, 44vw"
                alt="Siwen's History for a month: strength, cardio, calories burned, fasting, food eaten and water."
              />
            </div>
          </div>
        </section>

        <section id="privacy" className="lp-section" aria-labelledby="privacy-title">
          <div className="lp-section-head">
            <p className="lp-kicker">Privacy</p>
            <h2 id="privacy-title" className="lp-h2">
              Your data stays yours.
            </h2>
            <p className="lp-section-lead">Siwen is built so you can use all of it without handing anything over.</p>
          </div>
          <ul className="lp-privacy">
            <li>
              <h3>No ads, no tracking</h3>
              <p>Siwen shows no ads and doesn&apos;t follow you across other apps or websites.</p>
            </li>
            <li>
              <h3>No account needed</h3>
              <p>Without an account, what you log stays on your iPhone and Apple Watch.</p>
            </li>
            <li>
              <h3>Stored in the EU</h3>
              <p>If you sync with a Siwen account, your data is kept on a server in the EU.</p>
            </li>
            <li>
              <h3>AI only when you say</h3>
              <p>Every AI feature is off until you turn it on.</p>
            </li>
            <li>
              <h3>Take it with you</h3>
              <p>Export everything as CSV or JSON, or delete your account, any time in the app.</p>
            </li>
            <li>
              <h3>Photos stay home</h3>
              <p>Progress photos never leave the iPhone you added them on.</p>
            </li>
          </ul>
          <p className="lp-more">
            <Link href="/privacy">Read the privacy policy</Link>
          </p>
        </section>

        <section id="faq" className="lp-section lp-faq" aria-labelledby="faq-title">
          <div className="lp-section-head">
            <p className="lp-kicker">FAQ</p>
            <h2 id="faq-title" className="lp-h2">
              Questions, answered.
            </h2>
          </div>
          <div className="lp-faq-list">
            {faqs.map((item) => (
              <details key={item.q}>
                <summary>{item.q}</summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-final" aria-labelledby="final-title">
          <div className="lp-hero-glow" aria-hidden="true" />
          <Image src={icon} alt="" width={88} height={88} className="lp-final-icon" />
          <h2 id="final-title" className="lp-h2">
            One calm plan for your whole day.
          </h2>
          <StoreBadge />
        </section>
      </main>

      <footer className="lp-footer">
        <div className="lp-footer-inner">
          <div>
            <p className="lp-footer-brand">Siwen</p>
            <p>
              Help with the app, your account or a subscription:{" "}
              <a href="mailto:support@siwen.app">support@siwen.app</a>
            </p>
          </div>
          <div className="lp-footer-side">
            <nav aria-label="Legal" className="lp-footer-nav">
              <Link href="/privacy">Privacy</Link>
              <Link href="/terms">Terms</Link>
              <Link href="/support">Support</Link>
            </nav>
            <ThemeSwitch />
          </div>
        </div>
        <p className="lp-legal">
          Siwen is not a medical device. Apple, the Apple logo, iPhone and Apple Watch are trademarks of Apple Inc.,
          registered in the U.S. and other countries and regions. App Store is a service mark of Apple Inc.
        </p>
      </footer>
      <LandingMotion />
    </div>
  );
}
