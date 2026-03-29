// Server component — no 'use client'

import { FadeInWhenVisible } from '@/components/projects/FadeInWhenVisible'
import { ContactForm } from '@/components/contact/ContactForm'
import { SocialLinks } from '@/components/contact/SocialLinks'

export function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="py-24 md:py-32 border-t border-white/[0.06]"
    >
      <div className="max-w-7xl mx-auto px-4 md:px-8 lg:px-16">

        {/* Section header */}
        <FadeInWhenVisible delay={0}>
          <p className="font-sans text-xs tracking-[0.2em] uppercase text-white/40">
            Get In Touch
          </p>
          <h2
            id="contact-heading"
            className="font-heading text-4xl md:text-5xl font-bold text-white mt-2"
          >
            Contact
          </h2>
          <p className="font-sans text-white/50 mt-3 max-w-lg leading-relaxed">
            Have a project in mind or just want to say hi? I&apos;d love to hear from you.
          </p>
        </FadeInWhenVisible>

        {/* Two-column layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 mt-16">

          {/* Left: form */}
          <FadeInWhenVisible delay={0.1}>
            <ContactForm />
          </FadeInWhenVisible>

          {/* Right: social links + note */}
          <FadeInWhenVisible delay={0.2}>
            <div className="flex flex-col gap-10">
              <SocialLinks />

              {/* Personal note */}
              <div className="pt-8 border-t border-white/[0.06]">
                <p className="font-sans text-white/40 text-sm leading-relaxed">
                  I&apos;m a software and game developer based in South Africa, open to remote
                  freelance projects, collaborations, and interesting conversations. Whether
                  you&apos;re building a product, a game, or something that defies
                  categorisation — reach out.
                </p>
                <p className="font-sans text-white/25 text-xs leading-relaxed mt-4">
                  Typical response time: within 24 hours.
                </p>
              </div>
            </div>
          </FadeInWhenVisible>

        </div>
      </div>
    </section>
  )
}
