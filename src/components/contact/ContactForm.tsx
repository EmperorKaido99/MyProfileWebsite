'use client'

import { useState, useId } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useReducedMotion } from '@/hooks/useReducedMotion'

// ─── Types ────────────────────────────────────────────────────────────────────

type FormStatus = 'idle' | 'submitting' | 'success' | 'error'

interface FormFields {
  name: string
  email: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  message?: string
}

interface FieldProps {
  id: string
  label: string
  error?: string
  touched: boolean
  children: React.ReactNode
}

// ─── Validation ───────────────────────────────────────────────────────────────

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validate(fields: FormFields): FormErrors {
  const errors: FormErrors = {}
  if (!fields.name.trim() || fields.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.'
  }
  if (!fields.email.trim() || !EMAIL_REGEX.test(fields.email.trim())) {
    errors.email = 'Please enter a valid email address.'
  }
  if (!fields.message.trim() || fields.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters.'
  }
  return errors
}

// ─── Fake submission ──────────────────────────────────────────────────────────

async function submitForm(_fields: FormFields): Promise<void> {
  await new Promise<void>((r) => setTimeout(r, 1500))
  if (Math.random() > 0.1) return
  throw new Error('Simulated send failure.')
}

// ─── Field wrapper ────────────────────────────────────────────────────────────

function FieldWrapper({ id, label, error, touched, children }: FieldProps) {
  const errorId = `${id}-error`
  return (
    <div className="flex flex-col gap-1">
      <label
        htmlFor={id}
        className="font-sans text-xs tracking-wide text-white/50 uppercase"
      >
        {label}
      </label>
      {children}
      {touched && error && (
        <p id={errorId} className="font-sans text-xs text-red-400 mt-1" role="alert">
          {error}
        </p>
      )}
    </div>
  )
}

// ─── Spinner ──────────────────────────────────────────────────────────────────

function Spinner() {
  return (
    <svg
      className="animate-spin w-4 h-4"
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
    >
      <circle
        className="opacity-25"
        cx="12"
        cy="12"
        r="10"
        stroke="currentColor"
        strokeWidth="3"
      />
      <path
        className="opacity-75"
        fill="currentColor"
        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
      />
    </svg>
  )
}

// ─── Checkmark icon (animated via Framer Motion) ──────────────────────────────

interface CheckmarkProps {
  reduced: boolean
}

function AnimatedCheckmark({ reduced }: CheckmarkProps) {
  return (
    <svg
      viewBox="0 0 52 52"
      fill="none"
      className="w-16 h-16"
      aria-hidden="true"
    >
      <circle cx="26" cy="26" r="25" stroke="currentColor" strokeWidth="1.5" className="text-white/10" />
      <motion.path
        d="M14 26 L22 34 L38 18"
        stroke="white"
        strokeWidth="2.5"
        strokeLinecap="round"
        strokeLinejoin="round"
        fill="none"
        initial={{ pathLength: 0 }}
        animate={{ pathLength: 1 }}
        transition={
          reduced
            ? { duration: 0 }
            : { duration: 0.6, delay: 0.2, ease: [0.22, 1, 0.36, 1] }
        }
      />
    </svg>
  )
}

// ─── Success card ─────────────────────────────────────────────────────────────

interface SuccessCardProps {
  reduced: boolean
  onReset: () => void
}

function SuccessCard({ reduced, onReset }: SuccessCardProps) {
  return (
    <motion.div
      key="success"
      initial={reduced ? false : { opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
      className="flex flex-col items-center justify-center gap-6 py-16 text-center"
      aria-live="polite"
    >
      <AnimatedCheckmark reduced={reduced} />
      <div className="flex flex-col gap-2">
        <h3 className="font-heading text-2xl font-bold text-white">Message sent!</h3>
        <p className="font-sans text-white/50 text-sm leading-relaxed max-w-xs">
          Thanks for reaching out. I&apos;ll get back to you as soon as possible.
        </p>
      </div>
      <button
        type="button"
        onClick={onReset}
        className="
          mt-2 font-sans text-xs tracking-[0.18em] uppercase text-white/40
          hover:text-white transition-colors duration-300
          focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 rounded
        "
      >
        Send another
      </button>
    </motion.div>
  )
}

// ─── Main component ───────────────────────────────────────────────────────────

const INPUT_BASE =
  'w-full bg-white/[0.04] border border-white/10 rounded-xl px-4 py-3 font-sans text-sm text-white placeholder:text-white/30 outline-none transition-all duration-200 focus:border-white/30 focus:bg-white/[0.06]'
const INPUT_ERROR = 'border-red-400/50'

export function ContactForm() {
  const reduced = useReducedMotion()
  const uid = useId()

  const [status, setStatus] = useState<FormStatus>('idle')
  const [fields, setFields] = useState<FormFields>({ name: '', email: '', message: '' })
  const [errors, setErrors] = useState<FormErrors>({})
  const [touched, setTouched] = useState<Record<keyof FormFields, boolean>>({
    name: false,
    email: false,
    message: false,
  })

  const ids = {
    name: `${uid}-name`,
    email: `${uid}-email`,
    message: `${uid}-message`,
  }

  function handleBlur(field: keyof FormFields) {
    setTouched((prev) => ({ ...prev, [field]: true }))
    setErrors(validate({ ...fields }))
  }

  function handleChange(field: keyof FormFields, value: string) {
    const next = { ...fields, [field]: value }
    setFields(next)
    if (touched[field]) {
      setErrors(validate(next))
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()

    // Mark all as touched to show any remaining errors
    setTouched({ name: true, email: true, message: true })
    const currentErrors = validate(fields)
    setErrors(currentErrors)

    if (Object.keys(currentErrors).length > 0) return

    setStatus('submitting')
    try {
      await submitForm(fields)
      setStatus('success')
    } catch {
      setStatus('error')
    }
  }

  function handleReset() {
    setStatus('idle')
    setFields({ name: '', email: '', message: '' })
    setErrors({})
    setTouched({ name: false, email: false, message: false })
  }

  const isSubmitting = status === 'submitting'

  return (
    <div className="w-full">
      <AnimatePresence mode="wait">
        {status === 'success' ? (
          <SuccessCard key="success" reduced={reduced} onReset={handleReset} />
        ) : (
          <motion.form
            key="form"
            onSubmit={handleSubmit}
            noValidate
            initial={reduced ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={reduced ? undefined : { opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="flex flex-col gap-5"
          >
            {/* Error banner */}
            <AnimatePresence>
              {status === 'error' && (
                <motion.div
                  key="error-banner"
                  role="alert"
                  aria-live="polite"
                  initial={reduced ? false : { opacity: 0, y: -8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.25 }}
                  className="flex items-start gap-3 bg-red-400/10 border border-red-400/25 rounded-xl px-4 py-3"
                >
                  <svg
                    className="w-4 h-4 text-red-400 flex-shrink-0 mt-0.5"
                    viewBox="0 0 20 20"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path
                      fillRule="evenodd"
                      d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-8-5a.75.75 0 01.75.75v4.5a.75.75 0 01-1.5 0v-4.5A.75.75 0 0110 5zm0 10a1 1 0 100-2 1 1 0 000 2z"
                      clipRule="evenodd"
                    />
                  </svg>
                  <p className="font-sans text-sm text-red-400">
                    Something went wrong. Please try again.
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Name */}
            <FieldWrapper
              id={ids.name}
              label="Name"
              error={errors.name}
              touched={touched.name}
            >
              <input
                id={ids.name}
                type="text"
                name="name"
                autoComplete="name"
                placeholder="Your name"
                value={fields.name}
                onChange={(e) => handleChange('name', e.target.value)}
                onBlur={() => handleBlur('name')}
                disabled={isSubmitting}
                aria-invalid={touched.name && !!errors.name}
                aria-describedby={touched.name && errors.name ? `${ids.name}-error` : undefined}
                className={`${INPUT_BASE} ${touched.name && errors.name ? INPUT_ERROR : ''} disabled:opacity-50 disabled:cursor-not-allowed`}
              />
            </FieldWrapper>

            {/* Email */}
            <FieldWrapper
              id={ids.email}
              label="Email"
              error={errors.email}
              touched={touched.email}
            >
              <input
                id={ids.email}
                type="email"
                name="email"
                autoComplete="email"
                placeholder="you@example.com"
                value={fields.email}
                onChange={(e) => handleChange('email', e.target.value)}
                onBlur={() => handleBlur('email')}
                disabled={isSubmitting}
                aria-invalid={touched.email && !!errors.email}
                aria-describedby={touched.email && errors.email ? `${ids.email}-error` : undefined}
                className={`${INPUT_BASE} ${touched.email && errors.email ? INPUT_ERROR : ''} disabled:opacity-50 disabled:cursor-not-allowed`}
              />
            </FieldWrapper>

            {/* Message */}
            <FieldWrapper
              id={ids.message}
              label="Message"
              error={errors.message}
              touched={touched.message}
            >
              <textarea
                id={ids.message}
                name="message"
                rows={5}
                placeholder="Tell me about your project or just say hi…"
                value={fields.message}
                onChange={(e) => handleChange('message', e.target.value)}
                onBlur={() => handleBlur('message')}
                disabled={isSubmitting}
                aria-invalid={touched.message && !!errors.message}
                aria-describedby={touched.message && errors.message ? `${ids.message}-error` : undefined}
                className={`${INPUT_BASE} resize-none ${touched.message && errors.message ? INPUT_ERROR : ''} disabled:opacity-50 disabled:cursor-not-allowed`}
              />
            </FieldWrapper>

            {/* Submit */}
            <div className="pt-1">
              <button
                type="submit"
                disabled={isSubmitting}
                className="
                  inline-flex items-center justify-center gap-2
                  bg-white text-black font-heading font-semibold text-sm
                  px-8 py-3 rounded-xl
                  hover:bg-white/90 transition-colors duration-200
                  focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/50
                  disabled:opacity-60 disabled:cursor-not-allowed
                "
              >
                {isSubmitting ? (
                  <>
                    <Spinner />
                    Sending…
                  </>
                ) : (
                  'Send message'
                )}
              </button>
            </div>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  )
}
