"use client";

import { motion } from "framer-motion";
import Image from "next/image";

// ✅ ADDED
import { useRouter } from "next/navigation";
import { useRef, useState } from "react";

const container = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.12,
    },
  },
};

const item = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6 },
  },
};

export default function Home() {

  // ✅ ADDED
  const router = useRouter();
  const [showModal, setShowModal] = useState(false);
  const videoRef = useRef<HTMLVideoElement | null>(null);

  // ✅ ADDED
  const startCamera = async () => {
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
      }
    } catch {
      alert("Camera/Mic permission denied");
    }
  };

  // ✅ ADDED
  const handleStart = async () => {
    await startCamera();
    router.push("/interview");
  };

  return (
    <main className="min-h-screen text-white overflow-hidden relative">

      {/* 🌈 BACKGROUND */}
      <div className="fixed inset-0 -z-10 bg-[#0f0f1a]" />

      <div className="fixed inset-0 -z-10">
        <div className="absolute w-[600px] h-[600px] bg-purple-600/40 blur-[140px] top-[-100px] left-[-100px] rounded-full"></div>
        <div className="absolute w-[500px] h-[500px] bg-blue-500/40 blur-[140px] bottom-[-100px] right-[-100px] rounded-full"></div>
      </div>

      {/* ✅ NAVBAR WITH LOGO */}
      <nav className="px-12 py-6 border-b border-white/10 backdrop-blur-xl bg-white/5">
  <motion.h1
    initial={{ opacity: 0, y: -10 }}
    animate={{ opacity: 1, y: 0 }}
    whileHover={{ scale: 1.06 }}
    transition={{ duration: 0.4 }}
    className="relative inline-block text-2xl font-semibold tracking-tight cursor-pointer group"
  >

    {/* TEXT */}
    <span className="text-white">inter</span>

    <motion.span
      className="font-black bg-gradient-to-r from-purple-400 via-blue-400 to-indigo-400 bg-clip-text text-transparent"
      animate={{
        backgroundPosition: ["0% 50%", "100% 50%", "0% 50%"],
      }}
      transition={{
        duration: 6,
        repeat: Infinity,
        ease: "linear",
      }}
      style={{
        backgroundSize: "200% 200%",
      }}
    >
      vion
    </motion.span>

    <span className="absolute inset-0 blur-xl opacity-0 group-hover:opacity-70 transition duration-500 bg-gradient-to-r from-purple-500 to-blue-500 -z-10 rounded-full"></span>
    <span className="absolute left-0 -bottom-1 h-[2px] w-0 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-500"></span>

  </motion.h1>
</nav>

      {/* HERO */}
      <section className="py-40 flex flex-col items-center text-center px-6">

        <motion.div variants={container} initial="hidden" animate="show">

          <motion.h1
            variants={item}
            className="text-6xl md:text-7xl font-semibold tracking-tight leading-tight max-w-4xl"
          >
            Master{" "}
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              technical interviews
            </span>{" "}
            with AI
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-8 text-lg text-white/70 max-w-xl mx-auto"
          >
            Practice real interviews, get instant feedback, and improve faster
            with a realistic AI interviewer.
          </motion.p>

          <motion.div variants={item}>
            <button
              // ✅ ADDED
              onClick={() => setShowModal(true)}
              className="relative mt-12 px-10 py-4 rounded-xl font-medium text-white
            bg-gradient-to-r from-purple-500 to-blue-500
            shadow-[0_0_40px_rgba(139,92,246,0.4)]
            overflow-hidden group">
              <span className="relative z-10">Start Mock Interview</span>
              <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition" />
            </button>
          </motion.div>

        </motion.div>

      </section>

      {/* FEATURES */}
      <section className="py-32 px-10">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-4xl font-semibold text-center mb-20">
            Built to make you interview-ready
          </h2>

          <motion.div
            variants={container}
            initial="hidden"
            whileInView="show"
            viewport={{ once: true }}
            className="grid md:grid-cols-3 gap-10"
          >
            {[
              {
                title: "AI Interviewer",
                desc: "Realistic technical questions just like real interviews.",
              },
              {
                title: "Instant Feedback",
                desc: "Detailed insights on your answers and communication.",
              },
              {
                title: "Real Simulation",
                desc: "Experience pressure before the real interview.",
              },
            ].map((f, i) => (
              <motion.div key={i} variants={item} className="relative p-10 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-2xl">
                <h3 className="text-xl font-semibold mb-4">{f.title}</h3>
                <p className="text-white/70 text-sm">{f.desc}</p>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-32 px-10 border-y border-white/10">

  <div className="max-w-5xl mx-auto text-center">

    <h2 className="text-4xl font-semibold mb-20">
      How intervion works
    </h2>

    <div className="grid md:grid-cols-3 gap-12">

      {[
        {
          title: "1. Choose a role",
          desc: "Select frontend, backend, system design or algorithms.",
        },
        {
          title: "2. Start interview",
          desc: "AI asks questions like a real interviewer.",
        },
        {
          title: "3. Get feedback",
          desc: "Receive actionable feedback instantly.",
        },
      ].map((s, i) => (
        <div
          key={i}
          className="relative p-6 rounded-xl bg-white/5 border border-white/10 backdrop-blur-xl shadow-xl"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60" />

          <h3 className="font-semibold text-lg mb-2">{s.title}</h3>
          <p className="text-white/70 text-sm">{s.desc}</p>
        </div>
      ))}

    </div>

  </div>

</section>

      {/* PREVIEW */}
      <section className="py-32 px-10"></section>

      {/* CTA */}
      <section className="py-32 text-center border-t border-white/10">

        <h2 className="text-4xl font-semibold mb-6">
          Ready to level up your interviews?
        </h2>

        <button
          // ✅ ADDED
          onClick={() => setShowModal(true)}
          className="px-10 py-4 rounded-xl font-medium text-white
        bg-gradient-to-r from-purple-500 to-blue-500
        shadow-[0_0_40px_rgba(139,92,246,0.4)]
        hover:scale-105 active:scale-95 transition">
          Start Mock Interview
        </button>

      </section>

      {/* ✅ ADDED MODAL */}
      {showModal && (
        <div className="fixed inset-0 bg-black/70 backdrop-blur-sm flex items-center justify-center z-50">

          <div className="bg-white/5 border border-white/10 backdrop-blur-2xl 
          rounded-2xl p-8 w-full max-w-lg">

            <h2 className="text-2xl font-semibold mb-4">
              Ready for your interview?
            </h2>

            <ul className="text-white/70 text-sm space-y-2 mb-6">
              <li>• Camera and microphone will be used</li>
              <li>• Timer will start immediately</li>
              <li>• Do not leave midway</li>
            </ul>

            <video
              ref={videoRef}
              autoPlay
              muted
              className="w-full h-48 bg-black rounded-lg mb-4"
            />

            <div className="flex justify-between">

              <button
                onClick={() => setShowModal(false)}
                className="text-white/60 hover:text-white"
              >
                Cancel
              </button>

              <button
                onClick={handleStart}
                className="px-6 py-3 rounded-xl 
                bg-gradient-to-r from-purple-500 to-blue-500 
                hover:scale-105 transition"
              >
                Start Now
              </button>

            </div>

          </div>

        </div>
      )}
{/* 🔥 PREVIEW (RESTORED AT LAST) */}
<section className="py-32 px-10">

  <div className="max-w-4xl mx-auto text-center">

    <h2 className="text-4xl font-semibold mb-14">
      Practice like a real interview
    </h2>

    <motion.div
      initial={{ opacity: 0, scale: 0.96 }}
      whileInView={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.5 }}
      viewport={{ once: true }}
      className="relative rounded-2xl p-12 border border-white/10 
      bg-white/5 backdrop-blur-2xl text-left shadow-xl overflow-hidden"
    >

      <div className="absolute inset-0 bg-gradient-to-br from-white/10 via-transparent to-transparent opacity-60" />

      <p className="text-sm text-white/50 mb-3">AI Interviewer</p>

      <p className="mb-6 font-medium">
        Explain how a hash table works and its time complexity.
      </p>

      <textarea
        className="w-full p-4 rounded-lg bg-white/10 border border-white/20 
        text-white outline-none focus:ring-2 focus:ring-purple-500"
        rows={4}
        placeholder="Type your answer..."
      />

      <button className="mt-6 px-6 py-3 rounded-lg text-white font-medium
      bg-gradient-to-r from-purple-500 to-blue-500 shadow-md">
        Submit Answer
      </button>

    </motion.div>

  </div>

</section>
    </main>
  );
}