import { Metadata } from 'next';
import { MainLayout } from '@/components/layout/main-layout';
import { HeroSection } from '@/components/sections/hero-section';
import { FeaturesSection } from '@/components/sections/features-section';
import { HowItWorksSection } from '@/components/sections/how-it-works-section';
import { TestimonialsSection } from '@/components/sections/testimonials-section';
import { PricingSection } from '@/components/sections/pricing-section';
import { FAQSection } from '@/components/sections/faq-section';
import { CTASection } from '@/components/sections/cta-section';

export const metadata: Metadata = {
  title: 'WebApp - Modern Next.js 14 Template',
  description:
    'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui. Start building your next web application with confidence.',
  openGraph: {
    title: 'WebApp - Modern Next.js 14 Template',
    description:
      'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui. Start building your next web application with confidence.',
    url: 'https://webapp-template.vercel.app',
    siteName: 'WebApp Template',
    images: [
      {
        url: '/og-image.png',
        width: 1200,
        height: 630,
        alt: 'WebApp Template Preview',
      },
    ],
    locale: 'en_US',
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: 'WebApp - Modern Next.js 14 Template',
    description:
      'A comprehensive Next.js 14 template with TypeScript, Tailwind CSS, and shadcn/ui.',
    images: ['/og-image.png'],
  },
  keywords: [
    'Next.js',
    'React',
    'TypeScript',
    'Tailwind CSS',
    'shadcn/ui',
    'Web Development',
    'Template',
    'Boilerplate',
  ],
  authors: [{ name: 'WebApp Team' }],
  creator: 'WebApp Team',
  publisher: 'WebApp',
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function HomePage() {
  return (
    <MainLayout>
      {/* Hero Section */}
      <section id="hero">
        <HeroSection />
      </section>

      {/* Features Section */}
      <section id="features">
        <FeaturesSection />
      </section>

      {/* How It Works Section */}
      <section id="how-it-works">
        <HowItWorksSection />
      </section>

      {/* Testimonials Section */}
      <section id="testimonials">
        <TestimonialsSection />
      </section>

      {/* Pricing Section */}
      <section id="pricing">
        <PricingSection />
      </section>

      {/* FAQ Section */}
      <section id="faq">
        <FAQSection />
      </section>

      {/* Final CTA Section */}
      <section id="cta">
        <CTASection />
      </section>
    </MainLayout>
  );
}
