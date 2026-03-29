'use client'

import { useState, useRef, useMemo } from 'react'
import { motion, useInView, AnimatePresence } from 'framer-motion'

// ─── Data ─────────────────────────────────────────────────────────────────────

const CATEGORY_META = {
  frontend: { label: 'Frontend', color: '#6ee7f7', angle: -90 },
  backend:  { label: 'Backend',  color: '#a78bfa', angle: -18 },
  data:     { label: 'Data',     color: '#34d399', angle:  54 },
  infra:    { label: 'Infra',    color: '#fb923c', angle: 126 },
  design:   { label: 'Design',   color: '#f472b6', angle: 198 },
} as const

type CategoryId = keyof typeof CATEGORY_META

interface SkillEntry {
  name: string
  abbr: string
  category: CategoryId
  proficiency: number
  description: string
}

const SKILLS: SkillEntry[] = [
  // ── Frontend ──────────────────────────────────────────────────────────────
  { name: 'React',           abbr: 'Re', category: 'frontend', proficiency: 95, description: 'Component architecture, hooks, context, suspense & concurrent rendering patterns.' },
  { name: 'Blazor',          abbr: 'Bl', category: 'frontend', proficiency: 82, description: 'C# component model, server/WASM rendering modes, SignalR integration & .NET interop.' },
  { name: 'Next.js',         abbr: 'Nx', category: 'frontend', proficiency: 92, description: 'App Router, React Server Components, edge middleware, streaming & ISR.' },
  { name: 'TypeScript',      abbr: 'TS', category: 'frontend', proficiency: 90, description: 'Strict mode, generics, utility types, module augmentation & declaration files.' },
  { name: 'Tailwind CSS',    abbr: 'Tw', category: 'frontend', proficiency: 94, description: 'Design systems, custom plugins, JIT engine, responsive-first component patterns.' },
  { name: 'Three.js',        abbr: '3D', category: 'frontend', proficiency: 76, description: 'WebGL scenes, GLSL shaders, React Three Fiber, post-processing pipeline.' },
  { name: 'GSAP',            abbr: 'GS', category: 'frontend', proficiency: 83, description: 'ScrollTrigger, morph SVG, FLIP animations, complex sequenced timelines.' },
  { name: 'Web Components',  abbr: 'WC', category: 'frontend', proficiency: 70, description: 'Custom elements, shadow DOM, HTML templates & framework-agnostic component design.' },
  // ── Backend ───────────────────────────────────────────────────────────────
  { name: 'Node.js',         abbr: 'No', category: 'backend',  proficiency: 88, description: 'Event loop internals, streams, worker threads, REST & real-time APIs.' },
  { name: 'Express.js',      abbr: 'Ex', category: 'backend',  proficiency: 85, description: 'Middleware pipelines, route organisation, error handling & API versioning.' },
  { name: 'Django',          abbr: 'Dj', category: 'backend',  proficiency: 72, description: 'ORM, class-based views, DRF REST APIs, signals & Django admin.' },
  { name: 'FastAPI',         abbr: 'FA', category: 'backend',  proficiency: 78, description: 'Async Python APIs, Pydantic validation, OpenAPI auto-docs & dependency injection.' },
  { name: 'Ruby on Rails',   abbr: 'RR', category: 'backend',  proficiency: 60, description: 'MVC conventions, ActiveRecord, Action Cable & Rails API mode.' },
  { name: 'Golang',          abbr: 'Go', category: 'backend',  proficiency: 65, description: 'Concurrency with goroutines & channels, net/http, gRPC service implementations.' },
  { name: 'Spring Boot',     abbr: 'SB', category: 'backend',  proficiency: 58, description: 'Java Spring ecosystem, dependency injection, JPA repositories & REST controllers.' },
  { name: 'Laravel',         abbr: 'Lv', category: 'backend',  proficiency: 62, description: 'Eloquent ORM, Blade templates, queues, Sanctum auth & Artisan CLI.' },
  { name: 'NestJS',          abbr: 'Ns', category: 'backend',  proficiency: 75, description: 'Modular architecture, decorators, guards, interceptors & TypeORM integration.' },
  { name: 'Python',          abbr: 'Py', category: 'backend',  proficiency: 78, description: 'Async patterns, data pipelines, scripting & cross-framework backend development.' },
  { name: 'C#',              abbr: 'C#', category: 'backend',  proficiency: 82, description: '.NET 8, LINQ, async/await, Entity Framework & ASP.NET Core Web API.' },
  // ── Data ──────────────────────────────────────────────────────────────────
  { name: 'PostgreSQL',      abbr: 'PG', category: 'data',     proficiency: 85, description: 'Schema design, query optimisation, JSONB, full-text search & migrations.' },
  { name: 'MySQL',           abbr: 'My', category: 'data',     proficiency: 82, description: 'Relational modelling, indexing strategies, stored procedures & replication.' },
  { name: 'MongoDB',         abbr: 'Mg', category: 'data',     proficiency: 80, description: 'Document modelling, aggregation pipelines, Atlas search & change streams.' },
  { name: 'SQLite',          abbr: 'SL', category: 'data',     proficiency: 78, description: 'Embedded relational DB — WAL mode, FTS5 full-text search & mobile use cases.' },
  { name: 'Cassandra',       abbr: 'Ca', category: 'data',     proficiency: 55, description: 'Wide-column store, partition key design, CQL & eventual consistency patterns.' },
  { name: 'DynamoDB',        abbr: 'Dy', category: 'data',     proficiency: 68, description: 'Single-table design, GSIs, DynamoDB Streams & on-demand capacity.' },
  { name: 'Supabase',        abbr: 'Su', category: 'data',     proficiency: 75, description: 'Postgres-backed BaaS — Row Level Security, realtime subscriptions & Edge Functions.' },
  { name: 'Firebase',        abbr: 'Fb', category: 'data',     proficiency: 82, description: 'Firestore, Realtime Database, Auth, Cloud Functions & remote config.' },
  { name: 'Microsoft Fabric', abbr: 'Mf', category: 'data',   proficiency: 78, description: 'Lakehouse architecture, data pipelines, OneLake, Power BI integration & real-time analytics.' },
  // ── Infra ─────────────────────────────────────────────────────────────────
  { name: 'Docker',          abbr: 'Dk', category: 'infra',    proficiency: 82, description: 'Multi-stage builds, compose, networking & private container registries.' },
  { name: 'Kubernetes',      abbr: 'K8', category: 'infra',    proficiency: 75, description: 'Pod scheduling, services, ingress, Helm charts & cluster autoscaling.' },
  { name: 'Nginx',           abbr: 'Ng', category: 'infra',    proficiency: 78, description: 'Reverse proxy, load balancing, SSL termination & rate limiting config.' },
  { name: 'Kafka',           abbr: 'Kf', category: 'infra',    proficiency: 60, description: 'Event streaming, topic partitioning, consumer groups & exactly-once semantics.' },
  { name: 'RabbitMQ',        abbr: 'Rb', category: 'infra',    proficiency: 58, description: 'AMQP message broker, exchanges, routing keys & dead-letter queues.' },
  { name: 'Elasticsearch',   abbr: 'ES', category: 'infra',    proficiency: 62, description: 'Full-text search, index mapping, aggregations & ELK stack integration.' },
  { name: 'gRPC',            abbr: 'gR', category: 'infra',    proficiency: 65, description: 'Protocol Buffers, bidirectional streaming, service mesh & language interop.' },
  { name: 'JWT Auth',        abbr: 'JW', category: 'infra',    proficiency: 85, description: 'Token design, refresh rotation, JWKS, OAuth2 flows & session security.' },
  { name: 'AWS',             abbr: 'Aw', category: 'infra',    proficiency: 79, description: 'EC2, RDS, S3, CloudFront, Lambda, ECS & IAM roles and policies.' },
  { name: 'GCP',             abbr: 'GC', category: 'infra',    proficiency: 68, description: 'Cloud Run, BigQuery, Cloud Storage, Pub/Sub & GKE cluster management.' },
  { name: 'Azure',           abbr: 'Az', category: 'infra',    proficiency: 65, description: 'Azure Functions, App Service, Cosmos DB, AD B2C & DevOps pipelines.' },
  { name: 'Cloudflare',      abbr: 'CF', category: 'infra',    proficiency: 72, description: 'CDN, Workers, R2 storage, D1 database, DNS & DDoS protection.' },
  { name: 'Vercel',          abbr: 'Vc', category: 'infra',    proficiency: 88, description: 'Edge functions, preview deployments, analytics & CI/CD pipeline integration.' },
  { name: 'Heroku',          abbr: 'Hk', category: 'infra',    proficiency: 70, description: 'Dyno scaling, Procfile config, add-ons, review apps & pipeline promotions.' },
  { name: 'Terraform',       abbr: 'Tf', category: 'infra',    proficiency: 62, description: 'IaC, provider configs, state management, modules & remote backends.' },
  // ── Design ────────────────────────────────────────────────────────────────
  { name: 'Figma',                abbr: 'Fg', category: 'design', proficiency: 84, description: 'Component systems, auto-layout, variables, prototyping & developer handoff.' },
  { name: 'Framer',               abbr: 'Fr', category: 'design', proficiency: 78, description: 'Interactive prototypes, scroll animations & publishing components to npm.' },
  { name: 'Blender',              abbr: 'Bd', category: 'design', proficiency: 75, description: '3D modelling, rigging, animation, geometry nodes & Cycles/EEVEE rendering.' },
  { name: 'Unreal Engine 5',      abbr: 'U5', category: 'design', proficiency: 80, description: 'Nanite, Lumen, Blueprints, Niagara VFX, MetaHuman & level design.' },
  { name: 'Unreal Engine 4',      abbr: 'U4', category: 'design', proficiency: 75, description: 'Blueprint scripting, material editor, landscape tools & multiplayer framework.' },
  { name: 'Unity',                abbr: 'Un', category: 'design', proficiency: 78, description: 'C# scripting, physics, URP/HDRP, asset pipeline & cross-platform builds.' },
  { name: 'Photopea',             abbr: 'Pp', category: 'design', proficiency: 70, description: 'Browser-based Photoshop alternative — layer comps, masks & smart objects.' },
  { name: 'Adobe Photoshop',      abbr: 'Ps', category: 'design', proficiency: 75, description: 'Photo retouching, compositing, smart objects, actions & batch processing.' },
  { name: 'Adobe Illustrator',    abbr: 'Ai', category: 'design', proficiency: 72, description: 'Vector illustration, pen tool, symbol libraries & SVG export workflow.' },
  { name: 'Adobe After Effects',  abbr: 'Ae', category: 'design', proficiency: 70, description: 'Motion graphics, expressions, Lottie export, compositing & VFX.' },
  { name: 'Adobe Premiere Pro',   abbr: 'Pr', category: 'design', proficiency: 68, description: 'Video editing, colour grading, multicam sequences & Lumetri scopes.' },
  { name: 'Spline',               abbr: 'Sp', category: 'design', proficiency: 65, description: '3D for the web — interactive scenes, physics, animations & React embed.' },
]

// ─── Radar chart maths ────────────────────────────────────────────────────────

const CHART_SIZE = 220
const CX = 110
const CY = 110
const MAX_R = 82

function polar(angleDeg: number, r: number) {
  const rad = (angleDeg * Math.PI) / 180
  return { x: +(CX + r * Math.cos(rad)).toFixed(2), y: +(CY + r * Math.sin(rad)).toFixed(2) }
}

const AXES = (Object.keys(CATEGORY_META) as CategoryId[]).map(id => ({
  id,
  label: CATEGORY_META[id].label,
  color: CATEGORY_META[id].color,
  angle: CATEGORY_META[id].angle,
}))

function catAvg(id: CategoryId) {
  const s = SKILLS.filter(sk => sk.category === id)
  return s.reduce((sum, sk) => sum + sk.proficiency, 0) / s.length
}

function makePoints(fractions: Record<CategoryId, number>) {
  return AXES.map(ax => {
    const p = polar(ax.angle, fractions[ax.id] * MAX_R)
    return `${p.x},${p.y}`
  }).join(' ')
}

function gridPoints(frac: number) {
  return AXES.map(ax => {
    const p = polar(ax.angle, MAX_R * frac)
    return `${p.x},${p.y}`
  }).join(' ')
}

const DATA_FRACTIONS = Object.fromEntries(
  AXES.map(ax => [ax.id, catAvg(ax.id) / 100])
) as Record<CategoryId, number>

// ─── Proficiency ring constants ───────────────────────────────────────────────

const RING_R     = 13
const RING_CIRC  = +(2 * Math.PI * RING_R).toFixed(4)
const BIG_RING_R = 30
const BIG_CIRC   = +(2 * Math.PI * BIG_RING_R).toFixed(4)

// ─── Radar chart ─────────────────────────────────────────────────────────────

function RadarChart({ inView }: { inView: boolean }) {
  return (
    <svg
      width={CHART_SIZE}
      height={CHART_SIZE}
      viewBox={`0 0 ${CHART_SIZE} ${CHART_SIZE}`}
      role="img"
      aria-label="Skill proficiency radar chart across Frontend, Backend, Infra and Design"
      className="overflow-visible"
    >
      {/* Concentric grid polygons */}
      {[0.25, 0.5, 0.75, 1].map((frac, i) => (
        <motion.polygon
          key={frac}
          points={gridPoints(frac)}
          fill="none"
          stroke="rgba(255,255,255,0.055)"
          strokeWidth={frac === 1 ? 1.5 : 1}
          initial={{ opacity: 0 }}
          animate={{ opacity: inView ? 1 : 0 }}
          transition={{ duration: 0.4, delay: i * 0.09 }}
        />
      ))}

      {/* Axis spokes */}
      {AXES.map((ax, i) => {
        const tip = polar(ax.angle, MAX_R)
        return (
          <motion.line
            key={ax.id}
            x1={CX} y1={CY}
            x2={tip.x} y2={tip.y}
            stroke="rgba(255,255,255,0.07)"
            strokeWidth="1"
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.4, delay: 0.3 + i * 0.06 }}
          />
        )
      })}

      {/* Data polygon — scales up from center */}
      <motion.g
        style={{ transformOrigin: `${CX}px ${CY}px` }}
        initial={{ scale: 0 }}
        animate={{ scale: inView ? 1 : 0 }}
        transition={{
          duration: 0.75,
          delay: 0.55,
          ease: [0.22, 1, 0.36, 1] as [number, number, number, number],
        }}
      >
        {/* Filled area */}
        <polygon
          points={makePoints(DATA_FRACTIONS)}
          fill="rgba(110,231,247,0.07)"
          stroke="#6ee7f7"
          strokeWidth="1.5"
          strokeOpacity="0.45"
        />
        {/* Vertex dots */}
        {AXES.map(ax => {
          const p = polar(ax.angle, DATA_FRACTIONS[ax.id] * MAX_R)
          return (
            <circle key={ax.id} cx={p.x} cy={p.y} r="2.5" fill={ax.color} opacity="0.7" />
          )
        })}
      </motion.g>

      {/* Axis labels */}
      {AXES.map(ax => {
        const lp = polar(ax.angle, MAX_R + 24)
        const avg = Math.round(catAvg(ax.id))
        return (
          <motion.g
            key={ax.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: inView ? 1 : 0 }}
            transition={{ duration: 0.4, delay: 0.9 }}
          >
            <text
              x={lp.x} y={lp.y - 5}
              textAnchor="middle"
              fill={ax.color}
              fontSize="8"
              fontFamily="var(--font-dm-sans), sans-serif"
              fontWeight="600"
              letterSpacing="0.1em"
            >
              {ax.label.toUpperCase()}
            </text>
            <text
              x={lp.x} y={lp.y + 6}
              textAnchor="middle"
              fill="rgba(255,255,255,0.28)"
              fontSize="7"
              fontFamily="monospace"
            >
              {avg}%
            </text>
          </motion.g>
        )
      })}

      {/* Center origin dot */}
      <circle cx={CX} cy={CY} r="2" fill="rgba(255,255,255,0.15)" />
    </svg>
  )
}

// ─── Skill tile ───────────────────────────────────────────────────────────────

interface TileProps {
  skill: SkillEntry
  isSelected: boolean
  onSelect: () => void
  delay: number
  inView: boolean
}

function SkillTile({ skill, isSelected, onSelect, delay, inView }: TileProps) {
  const [hovered, setHovered] = useState(false)
  const active = hovered || isSelected
  const { color } = CATEGORY_META[skill.category]
  const ringOffset = active
    ? +(RING_CIRC * (1 - skill.proficiency / 100)).toFixed(4)
    : RING_CIRC

  return (
    <motion.button
      layout
      initial={{ opacity: 0, y: 16 }}
      animate={inView ? { opacity: 1, y: 0 } : { opacity: 0, y: 16 }}
      exit={{ opacity: 0, scale: 0.9 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
      onClick={onSelect}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      className="relative text-left w-full rounded-[3px] focus:outline-none focus-visible:ring-1 focus-visible:ring-white/20"
      aria-pressed={isSelected}
    >
      {/* Border — animated color on active */}
      <motion.div
        className="absolute inset-0 rounded-[3px] pointer-events-none"
        animate={{
          borderColor: active ? `${color}50` : 'rgba(255,255,255,0.07)',
          boxShadow: active ? `0 0 18px ${color}14` : 'none',
        }}
        transition={{ duration: 0.2 }}
        style={{ border: '1px solid' }}
      />

      {/* CRT scanline overlay */}
      {active && (
        <div
          className="absolute inset-0 rounded-[3px] pointer-events-none"
          style={{
            backgroundImage:
              'repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,0.018) 2px, rgba(255,255,255,0.018) 3px)',
            backgroundSize: '100% 3px',
          }}
        />
      )}

      {/* Left category accent bar */}
      <motion.div
        className="absolute left-0 top-[6px] bottom-[6px] w-[2px] rounded-full"
        animate={{ backgroundColor: color, opacity: active ? 1 : 0.25 }}
        transition={{ duration: 0.15 }}
      />

      {/* Tile body */}
      <div className="pl-4 pr-3 py-3 flex items-center justify-between gap-3">
        {/* Abbr badge + name */}
        <div className="flex items-center gap-2.5 min-w-0">
          <span
            className="shrink-0 font-mono text-[9px] font-bold tracking-wider px-1.5 py-[3px] rounded-[2px]"
            style={{
              color,
              backgroundColor: `${color}18`,
              border: `1px solid ${color}28`,
            }}
          >
            {skill.abbr}
          </span>
          <span
            className="font-heading font-semibold text-sm truncate transition-colors duration-150"
            style={{ color: active ? 'rgba(255,255,255,1)' : 'rgba(255,255,255,0.7)' }}
          >
            {skill.name}
          </span>
        </div>

        {/* Proficiency ring */}
        <svg
          width="32" height="32"
          viewBox="0 0 32 32"
          className="shrink-0"
          aria-label={`${skill.proficiency}% proficiency`}
        >
          {/* Track */}
          <circle cx="16" cy="16" r={RING_R} fill="none" stroke="rgba(255,255,255,0.07)" strokeWidth="2" />
          {/* Arc */}
          <motion.circle
            cx="16" cy="16" r={RING_R}
            fill="none"
            stroke={color}
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray={RING_CIRC}
            animate={{
              strokeDashoffset: ringOffset,
              opacity: active ? 1 : 0.35,
            }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            transform="rotate(-90 16 16)"
          />
          {/* Value */}
          <text x="16" y="20" textAnchor="middle" fill="rgba(255,255,255,0.45)" fontSize="7" fontFamily="monospace">
            {skill.proficiency}
          </text>
        </svg>
      </div>
    </motion.button>
  )
}

// ─── Detail panel ─────────────────────────────────────────────────────────────

function SkillDetail({ skill }: { skill: SkillEntry | null }) {
  if (!skill) {
    return (
      <div className="h-full min-h-[200px] flex items-center justify-center border border-white/[0.06] rounded-[3px] bg-[#0e0e0e]">
        <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/20">
          Select a skill
        </p>
      </div>
    )
  }

  const { color, label } = CATEGORY_META[skill.category]
  const bigOffset = +(BIG_CIRC * (1 - skill.proficiency / 100)).toFixed(4)

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key={skill.name}
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        exit={{ opacity: 0, y: -8 }}
        transition={{ duration: 0.25, ease: 'easeOut' }}
        className="flex flex-col gap-5 p-5 border border-white/[0.07] rounded-[3px] bg-[#0e0e0e]"
      >
        {/* Category badge */}
        <div className="flex items-center gap-2">
          <motion.div
            className="w-1.5 h-1.5 rounded-full"
            style={{ backgroundColor: color }}
            animate={{ boxShadow: `0 0 6px ${color}` }}
            transition={{ duration: 0.4, delay: 0.1 }}
          />
          <span
            className="font-mono text-[9px] tracking-[0.38em] uppercase"
            style={{ color }}
          >
            {label}
          </span>
        </div>

        {/* Ring + name */}
        <div className="flex items-center gap-4">
          <svg width="76" height="76" viewBox="0 0 76 76" className="shrink-0">
            {/* Track */}
            <circle cx="38" cy="38" r={BIG_RING_R} fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3" />
            {/* Glow */}
            <circle cx="38" cy="38" r={BIG_RING_R} fill="none" stroke={color} strokeWidth="6" opacity="0.06" />
            {/* Arc */}
            <motion.circle
              cx="38" cy="38" r={BIG_RING_R}
              fill="none"
              stroke={color}
              strokeWidth="3"
              strokeLinecap="round"
              strokeDasharray={BIG_CIRC}
              initial={{ strokeDashoffset: BIG_CIRC }}
              animate={{ strokeDashoffset: bigOffset }}
              transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
              transform="rotate(-90 38 38)"
            />
            {/* Number */}
            <text x="38" y="35" textAnchor="middle" fill="white" fontSize="15" fontFamily="var(--font-syne), sans-serif" fontWeight="700">
              {skill.proficiency}
            </text>
            <text x="38" y="47" textAnchor="middle" fill="rgba(255,255,255,0.3)" fontSize="7" fontFamily="monospace">
              / 100
            </text>
          </svg>

          <div className="min-w-0">
            <h3 className="font-heading font-bold text-[1.15rem] text-white leading-tight">
              {skill.name}
            </h3>
            <p className="font-mono text-[9px] tracking-[0.3em] uppercase text-white/28 mt-1">
              Proficiency
            </p>
          </div>
        </div>

        {/* Progress bar */}
        <div className="space-y-1.5">
          <div className="h-[2px] w-full bg-white/[0.07] rounded-full overflow-hidden">
            <motion.div
              className="h-full rounded-full"
              style={{ backgroundColor: color }}
              initial={{ width: '0%' }}
              animate={{ width: `${skill.proficiency}%` }}
              transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] }}
            />
          </div>
        </div>

        {/* Description */}
        <p className="font-sans text-[11px] text-white/42 leading-[1.7]">
          {skill.description}
        </p>
      </motion.div>
    </AnimatePresence>
  )
}

// ─── Main section ─────────────────────────────────────────────────────────────

export default function SkillsSection() {
  const [activeFilter, setActiveFilter] = useState<CategoryId | 'all'>('all')
  const [selected, setSelected] = useState<SkillEntry>(SKILLS[0])

  const radarRef = useRef<HTMLDivElement>(null)
  const gridRef  = useRef<HTMLDivElement>(null)

  const radarInView = useInView(radarRef, { once: true, margin: '-80px' })
  const gridInView  = useInView(gridRef, { once: true, margin: '-60px' })

  const filtered = useMemo(
    () => activeFilter === 'all' ? SKILLS : SKILLS.filter(s => s.category === activeFilter),
    [activeFilter]
  )

  const handleSelect = (skill: SkillEntry) => setSelected(skill)

  const filterOptions: Array<{ id: CategoryId | 'all'; label: string; color: string }> = [
    { id: 'all', label: 'All', color: '#ffffff' },
    ...AXES.map(ax => ({ id: ax.id, label: ax.label, color: ax.color })),
  ]

  return (
    <section id="skills" className="relative py-28 bg-[#0a0a0a] overflow-hidden">
      {/* Dot-grid background texture */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(circle, rgba(255,255,255,0.038) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="relative max-w-7xl mx-auto px-6">

        {/* ── Section header ─────────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="mb-16"
        >
          <p className="font-mono text-[9px] tracking-[0.45em] uppercase text-white/22 mb-3">
            03 / Skills &amp; Tools
          </p>
          <h2
            className="font-heading font-extrabold leading-[0.88] text-white"
            style={{ fontSize: 'clamp(2.6rem, 6.5vw, 5.5rem)', letterSpacing: '-0.028em' }}
          >
            Every tool
            <br />
            <span className="text-white/28">in the stack.</span>
          </h2>
        </motion.div>

        {/* ── Body: radar + grid ──────────────────────────────────── */}
        <div className="grid grid-cols-1 lg:grid-cols-[260px_1fr] gap-12 lg:gap-16 items-start">

          {/* Left — radar */}
          <div ref={radarRef} className="flex flex-col items-center gap-6 lg:sticky lg:top-8">
            <RadarChart inView={radarInView} />

            {/* Category legend */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: radarInView ? 1 : 0 }}
              transition={{ delay: 1.0, duration: 0.5 }}
              className="grid grid-cols-2 gap-x-8 gap-y-2.5 w-full"
            >
              {AXES.map(ax => (
                <div key={ax.id} className="flex items-center gap-2">
                  <div className="w-1.5 h-1.5 rounded-full shrink-0" style={{ backgroundColor: ax.color }} />
                  <span className="font-mono text-[9px] tracking-[0.15em] uppercase text-white/38">
                    {ax.label}
                  </span>
                  <span className="font-mono text-[9px] text-white/20 ml-auto">
                    {Math.round(catAvg(ax.id))}
                  </span>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right — filter + grid + detail */}
          <div className="flex flex-col gap-5">

            {/* Category filter */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, ease: 'easeOut' }}
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by category"
            >
              {filterOptions.map(opt => {
                const isActive = activeFilter === opt.id
                return (
                  <button
                    key={opt.id}
                    onClick={() => setActiveFilter(opt.id)}
                    className="font-mono text-[9px] tracking-[0.28em] uppercase px-3 py-1.5 rounded-[2px] transition-all duration-200 border"
                    style={{
                      borderColor: isActive ? opt.color : 'rgba(255,255,255,0.09)',
                      color: isActive ? opt.color : 'rgba(255,255,255,0.32)',
                      backgroundColor: isActive ? `${opt.color}12` : 'transparent',
                    }}
                  >
                    {opt.label}
                  </button>
                )
              })}
            </motion.div>

            {/* Grid + detail panel */}
            <div
              ref={gridRef}
              className="grid grid-cols-1 xl:grid-cols-[1fr_230px] gap-4 items-start"
            >
              {/* Skill tiles */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <AnimatePresence mode="popLayout">
                  {filtered.map((skill, i) => (
                    <SkillTile
                      key={skill.name}
                      skill={skill}
                      isSelected={selected?.name === skill.name}
                      onSelect={() => handleSelect(skill)}
                      delay={i * 0.04}
                      inView={gridInView}
                    />
                  ))}
                </AnimatePresence>
              </div>

              {/* Detail panel — desktop */}
              <div className="hidden xl:block">
                <SkillDetail skill={selected} />
              </div>
            </div>

            {/* Detail panel — mobile (below grid) */}
            <div className="xl:hidden">
              <SkillDetail skill={selected} />
            </div>
          </div>
        </div>

        {/* ── Marquee ticker ──────────────────────────────────────── */}
        <div className="mt-20 overflow-hidden border-t border-white/[0.045] pt-5">
          <motion.div
            className="flex gap-10 whitespace-nowrap"
            animate={{ x: ['0%', '-50%'] }}
            transition={{ duration: 35, repeat: Infinity, ease: 'linear' }}
          >
            {[...SKILLS, ...SKILLS].map((s, i) => (
              <span
                key={i}
                className="font-mono text-[9px] tracking-[0.3em] uppercase"
                style={{ color: `${CATEGORY_META[s.category].color}38` }}
              >
                {s.name}
              </span>
            ))}
          </motion.div>
        </div>

      </div>
    </section>
  )
}
