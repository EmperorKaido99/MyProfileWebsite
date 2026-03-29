import type { Metadata } from 'next'
import { Syne, DM_Sans } from 'next/font/google'
import { Navigation } from '@/components/ui/Navigation'
import './globals.css'

const syne = Syne({
  subsets: ['latin'],
  variable: '--font-syne',
  weight: ['400', '500', '600', '700', '800'],
})

const dmSans = DM_Sans({
  subsets: ['latin'],
  variable: '--font-dm-sans',
  weight: ['300', '400', '500', '600'],
})

// ─── Change this once the site is deployed ───────────────────────────────────
const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://malakaimathins.dev'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),

  title: {
    default: 'MalaKai Mathins — Developer Portfolio',
    template:  '%s | MalaKai Mathins',
  },

  description:
    'Full-stack developer and game developer from South Africa. Building premium web ' +
    'experiences with React, Next.js and TypeScript, and immersive worlds with Unreal Engine.',

  keywords: [
    'MalaKai Mathins',
    'full-stack developer',
    'game developer',
    'South Africa',
    'React',
    'Next.js',
    'TypeScript',
    'Unreal Engine',
    'Node.js',
    'PostgreSQL',
    'AWS',
    'portfolio',
  ],

  authors: [{ name: 'MalaKai Mathins', url: SITE_URL }],

  creator: 'MalaKai Mathins',

  openGraph: {
    type:        'website',
    locale:      'en_ZA',
    url:         SITE_URL,
    siteName:    'MalaKai Mathins',
    title:       'MalaKai Mathins — Developer Portfolio',
    description: 'Full-stack developer and game developer from South Africa.',
    // og:image is provided by src/app/opengraph-image.tsx
  },

  twitter: {
    card:        'summary_large_image',
    title:       'MalaKai Mathins — Developer Portfolio',
    description: 'Full-stack developer and game developer from South Africa.',
    creator:     '@malakaimathins', // update if you have a Twitter handle
    // twitter:image is inherited from opengraph-image.tsx
  },

  robots: {
    index:  true,
    follow: true,
    googleBot: {
      index:               true,
      follow:              true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet':       -1,
    },
  },

  alternates: {
    canonical: SITE_URL,
  },
}

// ─── JSON-LD Person schema ────────────────────────────────────────────────────

const personJsonLd = {
  '@context': 'https://schema.org',
  '@type':    'Person',
  name:       'MalaKai Mathins',
  url:        SITE_URL,
  jobTitle:   'Full Stack Developer',
  description:
    'Full-stack web and mobile developer and Unreal Engine game developer from South Africa ' +
    'with 6+ years of experience across engineering, 3D, and creative technology.',
  email:      'murasaki.jabari@gmail.com',
  nationality: {
    '@type': 'Country',
    name:    'South Africa',
  },
  sameAs: [
    'https://github.com/EmperorKaido99',
    'https://www.linkedin.com/in/malakaimathins/',
    'https://www.credly.com/users/malachi-mathins/badges',
  ],
  knowsAbout: [
    'React',
    'Next.js',
    'TypeScript',
    'Node.js',
    'PostgreSQL',
    'Python',
    'Redis',
    'GraphQL',
    'Docker',
    'AWS',
    'Figma',
    'Three.js',
    'GSAP',
    'Unreal Engine',
    '3D modeling',
    'Game development',
  ],
  hasCredential: {
    '@type':           'EducationalOccupationalCredential',
    name:              'AWS Certified Cloud Practitioner',
    credentialCategory: 'Professional Certification',
    recognizedBy: {
      '@type': 'Organization',
      name:    'Amazon Web Services',
    },
  },
}

// ─── Layout ───────────────────────────────────────────────────────────────────

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${syne.variable} ${dmSans.variable} font-sans antialiased bg-black text-white`}
      >
        {/* JSON-LD structured data — parsed by Google even in <body> */}
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
        />

        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-white focus:text-black focus:rounded"
        >
          Skip to content
        </a>

        <Navigation />

        <main id="main-content" className="min-h-screen">
          {children}
        </main>
      </body>
    </html>
  )
}
