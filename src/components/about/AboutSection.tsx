'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: (delay: number = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.8, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  }),
}

const stats = [
  { value: '6+',   label: 'Years Experience' },
  { value: 'UE5',  label: 'Unreal Engine' },
  { value: 'AWS',  label: 'Cloud Certified' },
  { value: 'DS',   label: 'Data Science' },
  { value: 'ZA',   label: 'South Africa' },
]

const highlights = [
  'Full-stack web & mobile development',
  'Unreal Engine 4 & 5 game development',
  '3D modeling, animation & rigging',
  'AWS certified cloud practitioner',
  'Digital art & Adobe Creative Suite',
  'IT security & infrastructure',
  'Data science & lake/warehouse architecture',
  'Microsoft Fabric & Jupyter notebooks',
]

const links = [
  { label: 'Email',          href: 'mailto:murasaki.jabari@gmail.com',                    accent: false },
  { label: 'LinkedIn',       href: 'https://www.linkedin.com/in/malakaimathins/',          accent: false },
  { label: 'GitHub',         href: 'https://github.com/EmperorKaido99',                   accent: false },
  { label: 'Certifications', href: 'https://www.credly.com/users/malachi-mathins/badges', accent: true  },
]

export default function AboutSection() {
  return (
    <section
      id="about"
      className="relative bg-black border-t border-white/[0.06] py-32 px-6 md:px-12 lg:px-24"
    >
      {/* Section label */}
      <motion.p
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.3 }}
        custom={0}
        className="font-sans text-[10px] tracking-[0.45em] uppercase text-white/25 mb-16 text-center"
      >
        About
      </motion.p>

      <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-28 items-start">

        {/* ── Left: Photo + Stats ───────────────────────────────────── */}
        <div className="flex flex-col items-center lg:items-start gap-10">

          {/* Photo — swap src once image is provided */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.1}
            className="relative w-64 h-64 md:w-72 md:h-72 flex-shrink-0"
          >
            <div className="w-full h-full bg-[#111] border border-white/[0.07] overflow-hidden relative">
              <Image
                src="/about-photo.jpeg"
                fill
                alt="MalaKai Mathins"
                className="object-cover"
                priority
              />
            </div>
            {/* Offset accent frame */}
            <div className="absolute -bottom-3 -right-3 w-full h-full border border-[#6ee7f7]/15 pointer-events-none" />
          </motion.div>

          {/* Stats */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.22}
            className="grid grid-cols-2 gap-px bg-white/[0.06] border border-white/[0.06] w-full max-w-[17rem]"
          >
            {stats.map(({ value, label }) => (
              <div key={label} className="bg-black px-5 py-4 flex flex-col gap-1">
                <span className="font-heading text-xl font-bold text-[#6ee7f7]">{value}</span>
                <span className="font-sans text-[9px] tracking-[0.22em] uppercase text-white/35 leading-snug">
                  {label}
                </span>
              </div>
            ))}
          </motion.div>
        </div>

        {/* ── Right: Bio ───────────────────────────────────────────── */}
        <div className="flex flex-col gap-7">

          {/* Name */}
          <motion.h2
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.15}
            className="font-heading font-extrabold text-white leading-[0.95]"
            style={{ fontSize: 'clamp(2.8rem, 5.5vw, 4.4rem)', letterSpacing: '-0.025em' }}
          >
            MalaKai<br />Mathins
          </motion.h2>

          {/* Primary bio */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.28}
            className="font-sans text-white/60 leading-[1.75] text-[0.95rem]"
          >
            I&apos;m a software and video game developer from South Africa with 6+ years of experience
            across both disciplines. I blend engineering rigour with creative expression — from
            building full-stack web and mobile apps to crafting immersive game worlds in Unreal Engine,
            and analysing complex datasets with modern data engineering tools.
          </motion.p>

          {/* Secondary bio */}
          <motion.p
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.4}
            className="font-sans text-white/45 leading-[1.75] text-[0.9rem]"
          >
            My toolkit spans cloud infrastructure, 3D modeling, animation, rigging, digital art,
            video editing, and data science (lakehouses, warehouses, Microsoft Fabric, Jupyter notebooks). I thrive at the intersection of technology and creativity — currently deepening
            my TypeScript expertise and actively building{' '}
            <span className="text-[#6ee7f7]/75">ALT Earth</span>, an original game project.
          </motion.p>

          {/* Highlights */}
          <motion.ul
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.52}
            className="grid grid-cols-1 sm:grid-cols-2 gap-y-3 gap-x-6 mt-1"
          >
            {highlights.map((item) => (
              <li key={item} className="flex items-center gap-3 font-sans text-[0.82rem] text-white/45">
                <span className="w-[3px] h-[3px] rounded-full bg-[#6ee7f7] flex-shrink-0" />
                {item}
              </li>
            ))}
          </motion.ul>

          {/* Links */}
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
            custom={0.62}
            className="flex flex-wrap items-center gap-x-5 gap-y-3 mt-3 pt-7 border-t border-white/[0.07]"
          >
            {links.map(({ label, href, accent }, i) => (
              <span key={label} className="flex items-center gap-5">
                {i > 0 && <span className="text-white/12 -ml-2">·</span>}
                <a
                  href={href}
                  target={href.startsWith('mailto') ? undefined : '_blank'}
                  rel={href.startsWith('mailto') ? undefined : 'noopener noreferrer'}
                  className={`
                    font-sans text-[10px] tracking-[0.28em] uppercase transition-colors duration-200
                    ${accent
                      ? 'text-[#6ee7f7]/60 hover:text-[#6ee7f7]'
                      : 'text-white/40 hover:text-white'}
                  `}
                >
                  {label}{accent && ' ↗'}
                </a>
              </span>
            ))}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
