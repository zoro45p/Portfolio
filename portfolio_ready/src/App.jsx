import React, { useState, useEffect } from "react";

const PROFILE = {
  name: "Your Name",
  role: "Senior Motion Designer & Video Editor",
  bio:
    "I craft cinematic storytelling and viral motion work using After Effects, DaVinci Resolve and Premiere. I help brands, creators and agencies turn ideas into high-impact visuals.",
  location: "Remote / Available for hire",
  skills: ["After Effects", "DaVinci Resolve", "Premiere Pro", "Color Grading", "Motion Design"],
  resume: "#"
};

const PROJECTS = [
  {
    id: 1,
    title: "Cinematic Brand Reel",
    description: "30s brand reel mixing color-graded footage and kinetic typography.",
    thumb: "https://via.placeholder.com/800x450.png?text=Project+1",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  },
  {
    id: 2,
    title: "Title Sequence — Short Film",
    description: "Stylized title sequence made in After Effects.",
    thumb: "https://via.placeholder.com/800x450.png?text=Project+2",
    video: "https://www.w3schools.com/html/movie.mp4"
  },
  {
    id: 3,
    title: "YouTube Channel Opener",
    description: "Fast-paced opener optimized for social.",
    thumb: "https://via.placeholder.com/800x450.png?text=Project+3",
    video: "https://www.w3schools.com/html/mov_bbb.mp4"
  }
];

const SOCIALS = [
  { name: "LinkedIn", url: "#" },
  { name: "Instagram", url: "#" },
  { name: "Email", url: "mailto:you@example.com" }
];

export default function App() {
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("nf_theme") || "dark";
    } catch (e) {
      return "dark";
    }
  });

  const [selected, setSelected] = useState(null);
  const [autoplay, setAutoplay] = useState(true);

  useEffect(() => {
    try { localStorage.setItem("nf_theme", theme); } catch (e) {}
  }, [theme]);

  const outerClass =
    theme === "dark"
      ? "min-h-screen font-sans bg-gradient-to-b from-[#0f0520] to-[#150824] text-white transition-all duration-500"
      : "min-h-screen font-sans bg-gradient-to-b from-white to-gray-100 text-[#0b0022] transition-all duration-500";

  return (
    <div className={outerClass}>
      <div className="max-w-6xl mx-auto p-6 lg:p-12">
        <header className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-full bg-gradient-to-br from-purple-400 to-indigo-600 shadow-lg flex items-center justify-center text-lg font-bold">NF</div>
            <div>
              <div className={`text-sm opacity-80 ${theme === 'dark' ? '' : 'text-gray-700'}`}>Portfolio</div>
              <div className={`text-xl font-semibold tracking-tight ${theme === 'dark' ? '' : 'text-gray-900'}`}>{PROFILE.name}</div>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {SOCIALS.map((s) => (
              <a key={s.name} href={s.url} className={`text-sm opacity-80 hover:opacity-100 ${theme === 'dark' ? '' : 'text-gray-700'}`} target="_blank" rel="noreferrer">{s.name}</a>
            ))}

            <button
              onClick={() => setTheme(theme === "dark" ? "light" : "dark")}
              className="ml-4 px-3 py-1 rounded-full bg-white/6 backdrop-blur-sm border border-white/10"
              aria-label="Toggle theme"
            >
              {theme === "dark" ? "Light" : "Dark"}
            </button>
          </div>
        </header>

        <section className="grid grid-cols-1 lg:grid-cols-3 gap-8 items-center">
          <div className="lg:col-span-2">
            <div className={`rounded-2xl p-8 ${theme === 'dark' ? 'bg-white/4 border-white/6' : 'bg-white shadow-md border-gray-200'} backdrop-blur-md shadow-2xl`}>
              <h1 className={`text-4xl lg:text-5xl font-extrabold tracking-tight leading-tight ${theme === 'dark' ? '' : 'text-gray-900'}`}>
                Futuristic motion & video <span className="bg-clip-text text-transparent bg-gradient-to-r from-purple-300 to-white">that sells</span>
              </h1>
              <p className={`mt-4 text-lg opacity-90 ${theme === 'dark' ? '' : 'text-gray-700'}`}>{PROFILE.bio}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <a href={PROFILE.resume} className="px-5 py-2 rounded-full border border-white/10 bg-gradient-to-r from-purple-600 to-indigo-600 shadow-lg text-sm font-medium">Download CV</a>
                <a href="#projects" className={`px-5 py-2 rounded-full border border-white/8 bg-white/6 text-sm ${theme === 'dark' ? '' : 'text-gray-800'}`}>View Work</a>
              </div>

              <div className="mt-6 flex gap-3 flex-wrap">
                {PROFILE.skills.map((s) => (
                  <span key={s} className={`text-sm px-3 py-1 rounded-full ${theme === 'dark' ? 'bg-white/5 border-white/6' : 'bg-gray-100 border border-gray-200 text-gray-700'}`}>{s}</span>
                ))}
              </div>
            </div>
          </div>

          <aside className={`rounded-2xl p-6 ${theme === 'dark' ? 'bg-white/4 border-white/6' : 'bg-white shadow-md border-gray-200'} backdrop-blur-md shadow-xl`}>
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-xl bg-gradient-to-br from-purple-400 to-indigo-600 flex items-center justify-center font-bold text-lg">YN</div>
              <div>
                <div className="font-semibold">{PROFILE.name}</div>
                <div className="text-sm opacity-80">{PROFILE.role}</div>
              </div>
            </div>

            <p className="mt-4 text-sm opacity-85">{PROFILE.location}</p>

            <div className="mt-4 flex gap-3">
              <a href={PROFILE.resume} className="text-sm underline">Resume</a>
              <a href="#contact" className="text-sm underline">Contact</a>
            </div>
          </aside>
        </section>

        <section id="projects" className="mt-12">
          <h2 className={`text-2xl font-bold ${theme === 'dark' ? '' : 'text-gray-900'}`}>Selected Work</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {PROJECTS.map((p) => (
              <article key={p.id} className={`rounded-xl overflow-hidden border ${theme === 'dark' ? 'border-white/6 bg-white/3' : 'border-gray-200 bg-white'} shadow-xl hover:scale-[1.01] transition-transform duration-300`}>
                <div className="relative">
                  <img src={p.thumb} alt={p.title} className="w-full h-44 object-cover" />
                  <button
                    onClick={() => setSelected(p)}
                    className="absolute inset-0 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity bg-gradient-to-t from-black/30 to-transparent"
                    aria-label={`Open ${p.title}`}
                  >
                    <div className="px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm">Play ▶</div>
                  </button>
                </div>
                <div className="p-4">
                  <h3 className={`font-semibold ${theme === 'dark' ? '' : 'text-gray-900'}`}>{p.title}</h3>
                  <p className={`mt-2 text-sm opacity-80 ${theme === 'dark' ? '' : 'text-gray-700'}`}>{p.description}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section id="contact" className={`mt-12 rounded-2xl p-8 ${theme === 'dark' ? 'bg-white/4 border-white/6' : 'bg-white shadow-md border-gray-200'} backdrop-blur-md`}>
          <div className="flex flex-col lg:flex-row items-start gap-8">
            <div className="flex-1">
              <h3 className={`text-xl font-bold ${theme === 'dark' ? '' : 'text-gray-900'}`}>Let's make something</h3>
              <p className={`mt-2 text-sm opacity-85 ${theme === 'dark' ? '' : 'text-gray-700'}`}>Available for freelance and agency collaborations. Pitch me your brief and timeline.</p>

              <div className="mt-4">
                <a href="mailto:you@example.com" className="inline-block px-6 py-3 rounded-full bg-gradient-to-r from-purple-600 to-indigo-600 font-medium">Hire Me</a>
              </div>
            </div>

            <form className={`${theme === 'dark' ? 'bg-white/5 border-white/6' : 'bg-gray-50 border-gray-200'} w-full lg:w-96 p-4 rounded-xl`}>
              <label className={`text-xs opacity-80 ${theme === 'dark' ? '' : 'text-gray-700'}`}>Name</label>
              <input className="w-full mt-1 p-2 rounded bg-transparent border border-white/8 text-sm" placeholder="Your name" />

              <label className="text-xs opacity-80 mt-3 block">Email</label>
              <input className="w-full mt-1 p-2 rounded bg-transparent border border-white/8 text-sm" placeholder="you@example.com" />

              <label className="text-xs opacity-80 mt-3 block">Brief</label>
              <textarea className="w-full mt-1 p-2 rounded bg-transparent border border-white/8 text-sm" rows="3" placeholder="Project brief, budget, timeline"></textarea>

              <div className="mt-4 flex justify-end">
                <button type="button" className="px-4 py-2 rounded-full bg-white/6">Send</button>
              </div>
            </form>
          </div>
        </section>

        <footer className={`mt-12 text-center opacity-80 text-sm ${theme === 'dark' ? '' : 'text-gray-700'}`}>© {new Date().getFullYear()} {PROFILE.name} — Motion & Editing</footer>
      </div>

      {selected && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-6">
          <div className="w-full max-w-4xl bg-black rounded-xl overflow-hidden">
            <div className="relative" style={{ paddingTop: "56.25%" }}>
              <video
                autoPlay={autoplay}
                controls
                src={selected.video}
                style={{ position: "absolute", top: 0, left: 0, width: "100%", height: "100%" }}
              />
            </div>
            <div className="p-4 flex items-center justify-between">
              <div>
                <div className="font-semibold">{selected.title}</div>
                <div className="text-sm opacity-80">{selected.description}</div>
              </div>
              <div className="flex items-center gap-3">
                <label className="text-sm opacity-90">Autoplay</label>
                <input type="checkbox" checked={autoplay} onChange={(e) => setAutoplay(e.target.checked)} />
                <button onClick={() => setSelected(null)} className="px-3 py-1 rounded bg-white/6">Close</button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
