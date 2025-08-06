"use client";


import Head from "next/head";

export default function Home() {
  return (
    <>
      <Head>
        <title>Nova Origin — CompAInion | NIC (Neuro-Intelligent Core)</title>
        <meta
          name="description"
          content="CompAInion (NIC): Futuristic AI bridging technical and emotional intelligence, prioritizing user trust and privacy."
        />
        {/* Consider linking to a Google Font like Orbitron or Inter for a modern tech look */}
        <link href="https://fonts.googleapis.com/css2?family=Orbitron:wght@700&family=Inter:wght@400;700&display=swap" rel="stylesheet"/>
      </Head>
      <main className="min-h-screen flex flex-col justify-center items-center px-4 relative bg-gradient-to-br from-gray-900 via-gray-950 to-blue-950 overflow-hidden font-sans">
        {/* Futuristic geometric background pattern (SVG or divs, optional for added polish) */}
        <div className="absolute inset-0 pointer-events-none select-none z-0 opacity-40">
          <svg width="100%" height="100%">
            <defs>
              <pattern id="grid" width="40" height="40" patternUnits="userSpaceOnUse">
                <path d="M 40 0 L 0 0 0 40" fill="none" stroke="#223255" strokeWidth="1"/>
              </pattern>
            </defs>
            <rect width="100%" height="100%" fill="url(#grid)" />
          </svg>
        </div>
        <div className="relative z-10 bg-gradient-to-b from-blue-950/80 to-gray-900/80 backdrop-blur-xl rounded-2xl shadow-2xl max-w-xl w-full p-10 border border-blue-700/60">
          <img
            src="/logo.svg" // Replace with your real logo
            alt="Nova Origin Logo"
            className="mx-auto mb-6 w-28 h-28 drop-shadow-glow-blue animate-fade-in-up"
            style={{ filter: "drop-shadow(0 0 16px #38bdf8)" }}
          />
          <h1 className="text-4xl font-orbitron font-extrabold mb-2 text-center text-blue-600 drop-shadow-glow-white animate-pulse">
            Welcome to
          </h1>
          <h2 className="text-3xl font-orbitron font-bold mb-3 text-center text-white animate-fade-in-up">
            Nova Origin’s <span className="text-blue-500">CompAInion</span>
          </h2>
          <h3 className="text-lg font-semibold mb-5 text-center tracking-widest text-cyan-400 uppercase animate-glow">
            NIC (Neuro-Intelligent Core)
          </h3>
          <p className="mb-7 text-gray-200 text-center text-lg leading-relaxed animate-fade-in-up">
            <span className="font-bold text-blue-300 mb-2 inline-block">Pioneering the future of AI.</span>
            <br />
            <span className="text-cyan-300 font-semibold">
              NIC bridges the gap between technical intelligence<br/> <span className="text-fuchsia-300">and emotional intelligence</span>
            </span>
            <br />
            <span className="block text-blue-400 mt-2 font-medium text-2xl">
              Prioritizing user <span className="font-bold">trust & privacy </span>
            </span>
          </p>
          <div className="mb-4 text-center">
            <span className="inline-block bg-gradient-to-r from-cyan-600 to-blue-500 text-white px-5 py-2 rounded-full text-base font-bold shadow-lg animate-glow tracking-wide">
              Coming Soon — Stay Tuned!
            </span>
          </div>
          <form className="mt-8 flex flex-col items-center gap-2 animate-fade-in">
            <p className="mb-1 text-sm text-gray-400 tracking-wide">Want early updates? Enter your email:</p>
            <div className="flex w-full max-w-sm">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-4 py-2 rounded-l-md border-0 outline-none bg-gray-800 text-white placeholder-gray-400 focus:ring-2 focus:ring-cyan-500 transition"
                required
              />
              <button
                type="submit"
                className="bg-gradient-to-r from-blue-500 to-cyan-400 text-white font-bold px-6 py-2 rounded-r-md shadow hover:from-cyan-400 hover:to-blue-600 transition-all hover:scale-105"
              >
                Notify Me
              </button>
            </div>
          </form>
        </div>
        <footer className="mt-12 text-xs text-gray-400 z-10 animate-fade-in-up">
          &copy; {new Date().getFullYear()} Nova Origin, Inc. All rights reserved.
        </footer>
      </main>
      {/* Optional: Global styles or @layer for custom font classes, glowing effects, etc. */}
      <style jsx global>{`
        .font-orbitron { font-family: 'Orbitron', 'Inter', Arial, sans-serif !important; }
        .drop-shadow-glow-blue { filter: drop-shadow(0 0 24px #38bdf8); }
        .drop-shadow-glow-white { filter: drop-shadow(0 0 18px #fff); }
        .animate-glow {
          animation: glow 2s infinite alternate;
        }
        @keyframes glow {
          to { text-shadow: 0 0 16px #38bdf8, 0 0 32px #08f7fe44; }
        }
        .animate-fade-in-up { animation: fadeInUp 1s ease; }
        @keyframes fadeInUp {
          from { opacity: 0; transform: translateY(20px);}
          to   { opacity:1;  transform: none;}
        }
        .animate-pulse {
          animation: pulse-blue 2s infinite;
        }
        @keyframes pulse-blue {
          0%, 100% { text-shadow: 0 0 8px #38bdf8; }
          50% { text-shadow: 0 0 24px #0ff; }
        }
      `}</style>
    </>
  );
}
