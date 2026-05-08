"use client";

import { motion } from "framer-motion";

const features = [
  {
    title: "AI study paths",
    description:
      "Adaptive journeys that tighten around every learner's goals, gaps, and exam timeline.",
    accent: "from-cyan-300 to-blue-500",
  },
  {
    title: "Live cohort energy",
    description:
      "High-signal rooms, mentor pulses, and peer momentum designed to keep ambition switched on.",
    accent: "from-fuchsia-300 to-violet-500",
  },
  {
    title: "Outcome dashboards",
    description:
      "Skill velocity, readiness scores, and next-best drills brought into one calm command center.",
    accent: "from-indigo-300 to-sky-400",
  },
];

const stats = [
  ["4.9x", "faster revision loops"],
  ["24/7", "AI mentor presence"],
  ["01", "focused launch cohort"],
];

const fadeUp = {
  hidden: { opacity: 0, y: 28 },
  visible: { opacity: 1, y: 0 },
};

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-black text-white">
      <div className="fixed inset-0 bg-[radial-gradient(circle_at_18%_18%,rgba(124,58,237,0.42),transparent_32%),radial-gradient(circle_at_82%_16%,rgba(14,165,233,0.34),transparent_30%),radial-gradient(circle_at_50%_92%,rgba(59,130,246,0.24),transparent_30%)]" />
      <motion.div
        aria-hidden="true"
        className="fixed -left-32 top-10 h-80 w-80 rounded-full bg-violet-600/30 blur-3xl"
        animate={{
          x: [0, 80, 20, 0],
          y: [0, 40, 120, 0],
          scale: [1, 1.18, 0.92, 1],
        }}
        transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
      />
      <motion.div
        aria-hidden="true"
        className="fixed -right-28 top-24 h-96 w-96 rounded-full bg-cyan-500/25 blur-3xl"
        animate={{
          x: [0, -70, -20, 0],
          y: [0, 80, 20, 0],
          scale: [1, 0.9, 1.16, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />
      <div className="fixed inset-0 bg-[linear-gradient(rgba(255,255,255,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.035)_1px,transparent_1px)] bg-[size:72px_72px] [mask-image:linear-gradient(to_bottom,black,transparent_82%)]" />

      <section
        id="top"
        className="relative z-10 mx-auto flex min-h-screen w-full max-w-7xl flex-col px-6 py-6 sm:px-8 lg:px-10"
      >
        <nav className="flex items-center justify-between">
          <motion.a
            href="#top"
            className="group flex items-center gap-3"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
          >
            <span className="grid h-10 w-10 place-items-center rounded-xl border border-white/15 bg-white/10 shadow-[0_0_40px_rgba(124,58,237,0.45)] backdrop-blur">
              <span className="h-3 w-3 rounded-full bg-cyan-300 shadow-[0_0_18px_rgba(103,232,249,1)]" />
            </span>
            <span className="text-lg font-semibold tracking-[0.32em] text-white">
              SKREAM
            </span>
          </motion.a>
          <motion.a
            href="#waitlist"
            className="rounded-full border border-cyan-300/30 bg-cyan-300/10 px-4 py-2 text-sm font-medium text-cyan-100 shadow-[0_0_28px_rgba(34,211,238,0.18)] backdrop-blur transition hover:border-cyan-200/60 hover:bg-cyan-300/15"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            Join waitlist
          </motion.a>
        </nav>

        <div className="grid flex-1 place-items-center py-16 text-center">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            animate="visible"
            transition={{ duration: 0.85, ease: "easeOut" }}
            className="relative max-w-5xl"
          >
            <motion.div
              aria-hidden="true"
              className="absolute inset-x-8 top-1/2 h-40 -translate-y-1/2 rounded-full bg-gradient-to-r from-violet-500/30 via-cyan-300/25 to-blue-500/30 blur-3xl"
              animate={{ opacity: [0.5, 0.85, 0.5], scale: [0.94, 1.06, 0.94] }}
              transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.p
              className="relative mx-auto mb-7 inline-flex items-center gap-4 rounded-full border border-violet-300/30 bg-white/[0.08] px-6 py-3 text-lg font-semibold text-violet-50 shadow-[0_0_52px_rgba(139,92,246,0.24)] backdrop-blur-xl sm:text-xl"
              animate={{
                boxShadow: [
                  "0 0 28px rgba(139,92,246,0.22)",
                  "0 0 58px rgba(34,211,238,0.24)",
                  "0 0 28px rgba(139,92,246,0.22)",
                ],
              }}
              transition={{ duration: 4, repeat: Infinity, ease: "easeInOut" }}
            >
              <span className="h-3 w-3 rounded-full bg-fuchsia-300 shadow-[0_0_18px_rgba(240,171,252,1)]" />
              Launch status
            </motion.p>
            <h1 className="relative text-7xl font-semibold leading-none tracking-normal text-white sm:text-8xl lg:text-[10rem]">
              Coming soon
            </h1>
            <p className="relative mx-auto mt-8 max-w-2xl text-lg leading-8 text-slate-300 sm:text-xl">
              SKREAM is building the next AI-native learning arena for ambitious
              students.
            </p>
          </motion.div>
        </div>

      </section>

      <section
        id="waitlist"
        className="relative z-10 mx-auto grid min-h-screen w-full max-w-7xl items-center gap-10 px-6 py-20 sm:px-8 lg:grid-cols-[1.02fr_0.98fr] lg:px-10"
      >
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.75, ease: "easeOut" }}
          className="max-w-3xl"
        >
          <h2 className="max-w-4xl text-4xl font-semibold leading-[0.98] tracking-normal text-white sm:text-5xl lg:text-6xl">
            Learn at the speed of your next breakthrough.
          </h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-slate-300">
            SKREAM is building a cinematic, AI-native learning arena where
            students train with precision, mentors move faster, and progress
            feels impossible to ignore.
          </p>

          <form className="mt-8 flex w-full max-w-xl flex-col gap-3 rounded-[1.75rem] border border-white/10 bg-white/[0.07] p-2 shadow-[0_0_70px_rgba(79,70,229,0.18)] backdrop-blur-xl sm:flex-row">
            <label className="sr-only" htmlFor="email">
              Email address
            </label>
            <input
              id="email"
              type="email"
              required
              placeholder="Enter your email"
              className="min-h-14 flex-1 rounded-full border border-white/10 bg-black/40 px-5 text-base text-white outline-none transition placeholder:text-slate-500 focus:border-cyan-300/70 focus:ring-4 focus:ring-cyan-300/10"
            />
            <button
              type="submit"
              className="min-h-14 rounded-full bg-white px-6 text-base font-semibold text-black transition hover:bg-cyan-100 focus:outline-none focus:ring-4 focus:ring-cyan-300/30"
            >
              Get early access
            </button>
          </form>

          <div className="mt-8 grid max-w-2xl gap-4 sm:grid-cols-3">
            {stats.map(([value, label], index) => (
              <motion.div
                key={label}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                transition={{ duration: 0.65, delay: index * 0.08 }}
                className="border-l border-white/15 pl-4"
              >
                <p className="text-2xl font-semibold text-white">{value}</p>
                <p className="mt-1 text-sm text-slate-400">{label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 42, scale: 0.96 }}
          whileInView={{ opacity: 1, x: 0, scale: 1 }}
          viewport={{ once: true, margin: "-120px" }}
          transition={{ duration: 0.9, ease: "easeOut" }}
          className="relative mx-auto w-full max-w-xl"
        >
          <div className="absolute -inset-8 rounded-[2rem] bg-gradient-to-br from-violet-500/25 via-cyan-400/20 to-blue-600/25 blur-2xl" />
          <div className="relative overflow-hidden rounded-[2rem] border border-white/12 bg-slate-950/72 p-4 shadow-2xl shadow-violet-950/40 backdrop-blur-2xl">
            <div className="flex items-center justify-between border-b border-white/10 pb-4">
              <div>
                <p className="text-sm text-slate-400">Learning cockpit</p>
                <p className="mt-1 text-lg font-semibold">Exam readiness</p>
              </div>
              <div className="rounded-full border border-emerald-300/30 bg-emerald-300/10 px-3 py-1 text-sm text-emerald-200">
                Live
              </div>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-[0.9fr_1.1fr]">
              <div className="rounded-2xl border border-white/10 bg-white/[0.05] p-4">
                <p className="text-sm text-slate-400">Focus score</p>
                <div className="mt-5 grid aspect-square place-items-center rounded-full bg-[conic-gradient(from_140deg,#22d3ee_0_74%,rgba(255,255,255,0.08)_74%_100%)] p-3 shadow-[0_0_45px_rgba(34,211,238,0.22)]">
                  <div className="grid h-full w-full place-items-center rounded-full bg-slate-950">
                    <div className="text-center">
                      <p className="text-4xl font-semibold">92</p>
                      <p className="text-xs uppercase tracking-[0.24em] text-cyan-200">
                        Ready
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-4">
                {[
                  "Neural algebra sprint",
                  "Physics recall stack",
                  "Essay clarity drill",
                ].map((item, index) => (
                  <motion.div
                    key={item}
                    className="rounded-2xl border border-white/10 bg-white/[0.055] p-4"
                    animate={{ y: [0, -5, 0] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      delay: index * 0.35,
                      ease: "easeInOut",
                    }}
                  >
                    <div className="flex items-center justify-between gap-4">
                      <p className="font-medium text-slate-100">{item}</p>
                      <span className="text-sm text-cyan-200">
                        {84 + index * 5}%
                      </span>
                    </div>
                    <div className="mt-3 h-2 overflow-hidden rounded-full bg-white/10">
                      <motion.div
                        className="h-full rounded-full bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400"
                        initial={{ width: "18%" }}
                        whileInView={{ width: `${72 + index * 8}%` }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.4, delay: 0.3 + index * 0.12 }}
                      />
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-20 sm:px-8 lg:px-10">
        <div className="grid gap-4 md:grid-cols-3">
          {features.map((feature, index) => (
            <motion.article
              key={feature.title}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, delay: index * 0.1 }}
              className="group relative overflow-hidden rounded-lg border border-white/10 bg-white/[0.055] p-6 shadow-2xl shadow-black/30 backdrop-blur-xl"
            >
              <div
                className={`mb-8 h-1.5 w-20 rounded-full bg-gradient-to-r ${feature.accent} shadow-[0_0_24px_rgba(125,211,252,0.34)]`}
              />
              <h2 className="text-xl font-semibold text-white">{feature.title}</h2>
              <p className="mt-4 leading-7 text-slate-400">{feature.description}</p>
              <div className="absolute inset-x-0 bottom-0 h-px bg-gradient-to-r from-transparent via-cyan-300/50 to-transparent opacity-0 transition group-hover:opacity-100" />
            </motion.article>
          ))}
        </div>
      </section>
    </main>
  );
}
