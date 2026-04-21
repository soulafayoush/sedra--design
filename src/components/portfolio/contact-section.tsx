'use client'

import { motion, useInView } from 'framer-motion'
import { useRef, useState } from 'react'
import { Mail, Phone, MapPin, Send, CheckCircle2 } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { useToast } from '@/hooks/use-toast'

interface FormData {
  name: string
  email: string
  subject: string
  message: string
}

interface FormErrors {
  name?: string
  email?: string
  subject?: string
  message?: string
}

function validate(data: FormData): FormErrors {
  const errors: FormErrors = {}
  if (!data.name.trim()) errors.name = 'Name is required'
  if (!data.email.trim()) {
    errors.email = 'Email is required'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(data.email)) {
    errors.email = 'Please enter a valid email'
  }
  if (!data.subject.trim()) errors.subject = 'Subject is required'
  if (!data.message.trim()) {
    errors.message = 'Message is required'
  } else if (data.message.trim().length < 10) {
    errors.message = 'Message must be at least 10 characters'
  }
  return errors
}

export function ContactSection() {
  const ref = useRef(null)
  const isInView = useInView(ref, { once: true, margin: '-100px' })
  const { toast } = useToast()
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    subject: '',
    message: '',
  })
  const [errors, setErrors] = useState<FormErrors>({})
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [submitted, setSubmitted] = useState(false)

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
    if (errors[name as keyof FormErrors]) {
      setErrors((prev) => ({ ...prev, [name]: undefined }))
    }
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    const validationErrors = validate(formData)
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors)
      toast({
        title: 'Please fix the errors',
        description: 'Check the form fields and try again.',
        variant: 'destructive',
      })
      return
    }

    setIsSubmitting(true)

    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500))

    setIsSubmitting(false)
    setSubmitted(true)
    toast({
      title: 'Message sent successfully!',
      description: 'Thank you for reaching out. I will get back to you soon.',
    })

    // Reset after delay
    setTimeout(() => {
      setFormData({ name: '', email: '', subject: '', message: '' })
      setSubmitted(false)
    }, 3000)
  }

  const contactInfo = [
    {
      icon: Mail,
      title: 'Email',
      value: 'sedra.ayoush2@gmail.com',
      href: 'mailto:sedra.ayoush2@gmail.com',
    },
    {
      icon: Phone,
      title: 'Phone',
      value: '+963 985 891 024',
      href: 'tel:+963985891024',
    },
    {
      icon: MapPin,
      title: 'Location',
      value: 'Almazza, Damascus, Syria',
      href: undefined,
    },
  ]

  return (
    <section id="contact" className="py-20 sm:py-32 px-4 sm:px-6 lg:px-8" ref={ref}>
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-12 sm:mb-20 text-center"
        >
          <span className="text-gold text-xs tracking-[0.3em] uppercase font-medium">
            Let&apos;s Connect
          </span>
          <h2 className="font-display text-3xl sm:text-4xl md:text-5xl font-light mt-3 mb-4 tracking-tight">
            Get in Touch
          </h2>
          <div className="section-divider mx-auto" />
          <p className="text-sm sm:text-base text-muted-foreground mt-6 max-w-xl mx-auto leading-relaxed">
            Interested in collaborating on your next interior design project? I would love to hear
            from you. Reach out through any of the channels below or fill out the contact form.
          </p>
        </motion.div>

        <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 max-w-5xl mx-auto">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="space-y-8"
          >
            {contactInfo.map((info) => {
              const Icon = info.icon
              const content = (
                <div className="flex items-start gap-4 group">
                  <div className="h-12 w-12 rounded-lg bg-gold/8 flex items-center justify-center flex-shrink-0 group-hover:bg-gold/15 transition-colors">
                    <Icon className="h-5 w-5 text-gold" />
                  </div>
                  <div>
                    <h4 className="text-sm tracking-wider uppercase text-muted-foreground mb-1">
                      {info.title}
                    </h4>
                    <p
                      className={`text-sm sm:text-base transition-colors ${
                        info.href ? 'hover:text-gold cursor-pointer' : ''
                      }`}
                    >
                      {info.value}
                    </p>
                  </div>
                </div>
              )
              return info.href ? (
                <a key={info.title} href={info.href} className="block">
                  {content}
                </a>
              ) : (
                <div key={info.title}>{content}</div>
              )
            })}
          </motion.div>

          {/* Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            {submitted ? (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="flex flex-col items-center justify-center py-16 text-center"
              >
                <div className="h-16 w-16 rounded-full bg-gold/10 flex items-center justify-center mb-6">
                  <CheckCircle2 className="h-8 w-8 text-gold" />
                </div>
                <h3 className="text-xl font-light tracking-tight mb-2">Thank You!</h3>
                <p className="text-sm text-muted-foreground">
                  Your message has been sent successfully. I will respond within 24 hours.
                </p>
              </motion.div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid sm:grid-cols-2 gap-4 sm:gap-5">
                  <div>
                    <label className="text-xs tracking-wider uppercase text-muted-foreground mb-2 block">
                      Name
                    </label>
                    <Input
                      name="name"
                      value={formData.name}
                      onChange={handleChange}
                      placeholder="Your name"
                      className={`bg-card border-gold/15 focus:border-gold/50 h-11 text-sm ${
                        errors.name ? 'border-destructive' : ''
                      }`}
                    />
                    {errors.name && (
                      <p className="text-xs text-destructive mt-1">{errors.name}</p>
                    )}
                  </div>
                  <div>
                    <label className="text-xs tracking-wider uppercase text-muted-foreground mb-2 block">
                      Email
                    </label>
                    <Input
                      name="email"
                      type="email"
                      value={formData.email}
                      onChange={handleChange}
                      placeholder="your@email.com"
                      className={`bg-card border-gold/15 focus:border-gold/50 h-11 text-sm ${
                        errors.email ? 'border-destructive' : ''
                      }`}
                    />
                    {errors.email && (
                      <p className="text-xs text-destructive mt-1">{errors.email}</p>
                    )}
                  </div>
                </div>
                <div>
                  <label className="text-xs tracking-wider uppercase text-muted-foreground mb-2 block">
                    Subject
                  </label>
                  <Input
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    placeholder="Project inquiry"
                    className={`bg-card border-gold/15 focus:border-gold/50 h-11 text-sm ${
                      errors.subject ? 'border-destructive' : ''
                    }`}
                  />
                  {errors.subject && (
                    <p className="text-xs text-destructive mt-1">{errors.subject}</p>
                  )}
                </div>
                <div>
                  <label className="text-xs tracking-wider uppercase text-muted-foreground mb-2 block">
                    Message
                  </label>
                  <Textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tell me about your project..."
                    rows={5}
                    className={`bg-card border-gold/15 focus:border-gold/50 text-sm resize-none ${
                      errors.message ? 'border-destructive' : ''
                    }`}
                  />
                  {errors.message && (
                    <p className="text-xs text-destructive mt-1">{errors.message}</p>
                  )}
                </div>
                <Button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full bg-gold text-charcoal hover:bg-gold-light transition-all duration-300 h-12 text-xs sm:text-sm tracking-widest uppercase font-medium disabled:opacity-60"
                >
                  {isSubmitting ? (
                    <span className="flex items-center gap-2">
                      <motion.div
                        animate={{ rotate: 360 }}
                        transition={{ repeat: Infinity, duration: 1, ease: 'linear' }}
                        className="h-4 w-4 border-2 border-charcoal/30 border-t-charcoal rounded-full"
                      />
                      Sending...
                    </span>
                  ) : (
                    <span className="flex items-center gap-2">
                      <Send className="h-4 w-4" />
                      Send Message
                    </span>
                  )}
                </Button>
              </form>
            )}
          </motion.div>
        </div>
      </div>
    </section>
  )
}
