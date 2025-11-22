import React, { useEffect, useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Moon, Sun, Github, Linkedin, Mail } from 'lucide-react'
import ScrollAssemble from './components/ScrollAssemble'
import ContactEmailJS from "./components/ContactEmailJS";

const siteData = {
  name: 'SIDDHARTH RAMESH DESAI',
  role: 'Software & Systems Developer',
  tagline: 'Passionate about technology and learning every day.',
  about:
    `Computer Science student with strong technical knowledge and hands-on experience in computer operations. Worked for over a year in a computer training center, gaining practical skills in system handling, troubleshooting, and assisting users with technical issues. Confident in programming, software tools, and system maintenance. Highly eager to apply my skills in a professional environment while continuously learning new technologies.`,
  skills: [
    { name: 'Python', level: 92 },
    { name: 'C/C++', level: 82 },
    { name: 'HTML', level: 94 },
    { name: 'CSS', level: 88 },
    { name: 'JavaScript', level: 80 },
    { name: 'OpenCV', level: 82 },
    { name: 'Tkinter / PyQt', level: 76 },
    { name: 'Cryptography (basics)', level: 60 }
  ],
  projects: [
    {
      name: 'AI Chatbot (Mistral integration)',
      desc: 'A small assistant with voice I/O, camera support and a desktop GUI. Built for private/local use and quick prototyping.',
      tech: ['Python', 'Mistral LLM', 'OpenCV', 'Tkinter'],
      link: '#'
    },
    {
      name: 'Image Steganography Toolkit',
      desc: 'Encode/decode workflow for hiding messages inside images with optional encryption and access control.',
      tech: ['Python', 'Pillow', 'OpenCV', 'Cryptography'],
      link: 'https://github.com/siddhudesai000001-arch/image-steganography'
    }
  ],
  experience: [
    {
      company: 'Manisha Computers And Typing Institute',
      role: 'Lead Computer Operator & Trainer',
      period: '2019 - 2023',
      desc:
        'Handled system maintenance, troubleshooting, software installation and trained users. Built small tools for routine tasks and supported day-to-day operations.'
    },
    {
      company: 'Freelance / Personal Projects',
      role: 'Developer',
      period: '2018 - Present',
      desc:
        'Built desktop utilities, automation scripts and proof-of-concept AI tools for experimentation and small clients.'
    }
  ],
  social: {
    github: 'https://github.com/siddhudesai000001-arch',
    linkedin: 'https://www.linkedin.com/in/sid-desai-50955939a/',
    resumeFile: '/src/assets/resume.pdf',
    mail: 'mailto:siddhudesai000001@gmail.com'
  }
}

export default function App() {
  const [loading, setLoading] = useState(true)
  const [dark, setDark] = useState(true)
  const [pointer, setPointer] = useState({ x: 0, y: 0 })
  const skillRefs = useRef([])

  useEffect(() => {
    const t = setTimeout(() => setLoading(false), 700)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => {
    const onMove = (e) =>
      setPointer({
        x: (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2),
        y: (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2)
      })
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [])

  useEffect(() => {
    const obs = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            const el = e.target
            const target = el.getAttribute('data-target')
            el.style.setProperty('--bar', target + '%')
            obs.unobserve(el)
          }
        })
      },
      { threshold: 0.25 }
    )
    skillRefs.current.forEach((r) => {
      if (r) obs.observe(r)
    })
    return () => obs.disconnect()
  }, [])

  const reveal = { hidden: { opacity: 0, y: 16 }, show: { opacity: 1, y: 0, transition: { duration: 0.75 } } }

  return (
    <div className={dark ? 'min-h-screen bg-gray-900 text-gray-100' : 'min-h-screen bg-white text-gray-900'}>

      {/* ONLY FIX: Proper dark-mode readable text for contact inputs */}
      <style>{`
        .contact-form input,
        .contact-form textarea {
          background: rgba(255,255,255,0.05) !important;
          color: #ffffff !important;
          border: 1px solid rgba(255,255,255,0.15) !important;
        }
        .contact-form ::placeholder {
          color: rgba(255,255,255,0.7) !important;
        }
      `}</style>

      <AnimatePresence>
        {loading && (
          <motion.div
            key="loader"
            initial={{ opacity: 1 }}
            exit={{ opacity: 0, transition: { duration: 0.35 } }}
            className="fixed inset-0 z-[130] flex items-center justify-center bg-black/92"
          >
            <div className="flex flex-col items-center gap-4">
              <div className="w-[112px] h-[112px] rounded-full overflow-hidden ring-1 ring-white/10 shadow-xl">
                <img src="/src/assets/profile.jpg" alt="loader" className="w-full h-full object-cover" />
              </div>
              <motion.h1 initial={{ y: 8, opacity: 0 }} animate={{ y: 0, opacity: 1 }} transition={{ delay: 0.12 }} className="text-lg font-semibold">
                {siteData.name}
              </motion.h1>
              <div className="mt-2 h-2 w-48 rounded-full bg-white/6 overflow-hidden">
                <div className="h-full bg-gradient-to-r from-indigo-500 to-pink-500 animate-loader-fast" />
              </div>
              <p className="mt-2 text-xs opacity-70">Loading portfolio…</p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="relative z-10">

        {/* HERO — unchanged */}
        <header
          className="relative min-h-[80vh] flex items-center overflow-hidden"
          style={{
            backgroundImage: `url('/src/assets/profile.jpg')`,
            backgroundSize: 'cover',
            backgroundPosition: 'center center'
          }}
        >
          {/* overlay must not catch clicks — pointer-events-none */}
          <div className={`absolute inset-0 backdrop-blur-sm pointer-events-none ${dark ? 'bg-white/12' : 'bg-black/60'}`} />
          <div className="absolute inset-0 pointer-events-none">
            <div className="orb orb-1" />
            <div className="orb orb-2" />
            <div className="orb orb-3" />
          </div>

          <div className="max-w-6xl mx-auto w-full px-6 relative z-20 py-12">
            <div className="flex items-center justify-between mb-6">
              <div />
              <div className="flex items-center gap-3">
                <button aria-label="toggle dark mode" onClick={() => setDark(!dark)} className="p-2 rounded-lg bg-white/6 hover:bg-white/8 transition">
                  {dark ? <Sun size={16} /> : <Moon size={16} />}
                </button>

                <a href={siteData.social.github} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/6">
                  <Github size={16} />
                </a>
                <a href={siteData.social.linkedin} target="_blank" rel="noreferrer" className="p-2 rounded-lg bg-white/6">
                  <Linkedin size={16} />
                </a>
                {/* Mail icon: keep siteData.social.mail (no other change), add safe fallback */}
                <a
                  href={siteData.social.mail}
                  onClick={(e) => {
                    // keep href intact but add fallback behaviour
                    e.preventDefault()
                    const to = (siteData.social.mail || '').replace(/^mailto:/i, '')
                    // try native mailto
                    window.location.href = `mailto:${to}`
                    // fallback: open Gmail compose after a short delay if native handler not available
                    setTimeout(() => {
                      const gmailUrl = `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to)}`
                      window.open(gmailUrl, '_blank', 'noopener,noreferrer')
                    }, 500)
                  }}
                  className="p-2 rounded-lg bg-white/6"
                  title={siteData.social.mail}
                >
                  <Mail size={16} />
                </a>
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-6 items-center">
              <motion.div initial="hidden" whileInView="show" viewport={{ once: true, amount: 0.2 }} variants={{ show: { transition: { staggerChildren: 0.12 } } }}>
                <motion.h1 variants={reveal} className={`text-5xl md:text-6xl font-extrabold h-futuristic leading-tight ${dark ? 'text-white' : 'text-black'}`}>
                  {siteData.name}
                </motion.h1>

                <motion.p variants={reveal} className={`mt-4 text-lg md:text-xl font-medium max-w-2xl ${dark ? 'text-gray-100' : 'text-gray-800'}`}>
                  {siteData.role} — <span className="opacity-85">{siteData.tagline}</span>
                </motion.p>

                <motion.div variants={reveal} className="mt-6 flex items-center gap-4">
                  <a
                    href={siteData.social.resumeFile}
                    target="_blank"
                    rel="noreferrer"
                    download
                    className="px-5 py-3 rounded-full ring-1 ring-inset bg-white/6 hover:scale-105 transform transition text-sm md:text-base"
                  >
                    Download Resume
                  </a>

                  <a
                    href="#projects"
                    className="px-5 py-3 rounded-full bg-gradient-to-r from-indigo-500 to-pink-500 shadow-lg text-white hover:scale-[1.02] transition text-sm md:text-base"
                  >
                    View Work
                  </a>
                </motion.div>

                <motion.div variants={reveal} className="mt-8 space-y-3 max-w-[640px]">
                  {siteData.skills.map((s, i) => (
                    <div key={s.name} className="flex items-center justify-between gap-4">
                      <div className="w-32 text-sm opacity-90">{s.name}</div>
                      <div className="flex-1">
                        <div
                          ref={(el) => (skillRefs.current[i] = el)}
                          data-target={s.level}
                          className="h-4 rounded-full bg-white/8 relative overflow-hidden"
                          style={{ '--bar': '0%' }}
                        >
                          <div className="h-full bg-gradient-to-r from-indigo-500 to-pink-500" style={{ width: 'var(--bar)' }} />
                        </div>
                      </div>
                      <div className="w-12 text-right text-sm opacity-80">{s.level}%</div>
                    </div>
                  ))}
                </motion.div>
              </motion.div>

              <motion.aside initial={{ opacity: 0, x: 18 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ delay: 0.18 }} className="flex justify-end md:justify-center">
                <div
                  className="w-72 h-96 md:w-[480px] md:h-[600px] rounded-3xl overflow-hidden ring-1 ring-white/10 shadow-2xl"
                  style={{
                    transform: `translate3d(${pointer.x * -10}px, ${pointer.y * -8}px, 0)`,
                    transition: 'transform 0.06s linear'
                  }}
                >
                  <img src="/src/assets/profile.jpg" alt="profile" className="w-full h-full object-cover" />
                </div>
              </motion.aside>
            </div>
          </div>
        </header>

        {/* MAIN CONTENT — unchanged */}
        <main className="max-w-6xl mx-auto px-6 py-16 space-y-20">

          {/* ABOUT */}
          <section id="about">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl md:text-4xl font-semibold mb-4">
              About
            </motion.h2>
            <motion.p initial={{ opacity: 0, y: 14 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-lg md:text-xl opacity-90 max-w-3xl">
              {siteData.about}
            </motion.p>
          </section>

          {/* EXPERIENCE */}
          <section id="experience">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl md:text-4xl font-semibold mb-6">
              Experience
            </motion.h2>

            <div className="flex flex-col gap-6">
              {siteData.experience.map((e) => (
                <motion.article key={e.company} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-6 md:p-8 rounded-2xl ring-1 ring-inset ring-white/6 bg-white/3 min-h-[220px]">
                  <div className="flex items-start justify-between">
                    <div>
                      <h4 className="text-lg md:text-2xl font-semibold">{e.role} — <span className="text-sm md:text-base opacity-80 font-medium">{e.company}</span></h4>
                      <p className="text-sm md:text-base opacity-70 mt-1">{e.period}</p>
                    </div>
                  </div>
                  <p className="mt-4 md:mt-6 text-sm md:text-base opacity-85">{e.desc}</p>
                </motion.article>
              ))}
            </div>
          </section>

          {/* PROJECTS */}
          <section id="projects">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl md:text-4xl font-semibold mb-6">
              Selected Projects
            </motion.h2>

            <div className="flex flex-col gap-8">
              {siteData.projects.map((p, i) => (
                <motion.article key={p.name} initial={{ opacity: 0, y: 18 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.18 }} transition={{ duration: 0.8, delay: i * 0.08 }} className="p-6 md:p-8 rounded-2xl ring-1 ring-inset ring-white/6 bg-white/3 min-h-[240px]">
                  <div className="flex items-start justify-between gap-4 md:gap-8">
                    <div className="flex-1">
                      <h3 className="text-xl md:text-2xl font-semibold">{p.name}</h3>
                      <p className="text-sm md:text-base opacity-80 mt-2">{p.desc}</p>
                      <div className="mt-4 flex flex-wrap gap-2">
                        {p.tech.map((t) => (
                          <span key={t} className="text-xs md:text-sm px-2 py-1 rounded-md ring-1 ring-inset">{t}</span>
                        ))}
                      </div>
                    </div>

                    <div className="flex-shrink-0 mt-2">
                      <a href={p.link} className="text-sm md:text-base font-medium underline">Open</a>
                    </div>
                  </div>
                </motion.article>
              ))}
            </div>
          </section>

          {/* CONTACT — fixed */}
          <section id="contact">
            <motion.h2 initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="text-3xl md:text-4xl font-semibold mb-4">
              Contact
            </motion.h2>

            <motion.div initial={{ opacity: 0, y: 12 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="p-6 md:p-8 rounded-2xl ring-1 ring-inset bg-white/3">
              <p className="text-sm md:text-base opacity-80">Want to work together? Send a message.</p>

              {/* FIXED: ContactEmailJS inside `.contact-form` */}
              <div className="mt-4 contact-form">
                <ContactEmailJS />
              </div>
            </motion.div>
          </section>

          {/* SCROLL ASSEMBLE — unchanged */}
          <ScrollAssemble dark={dark} />

          <footer className="mt-12 text-center text-sm md:text-base opacity-60">
            Made by siddharth desai • Built with React + Tailwind + Framer Motion
          </footer>
        </main>
      </div>
    </div>
  )
}
