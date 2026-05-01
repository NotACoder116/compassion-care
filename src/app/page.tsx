'use client';

import Image from 'next/image';
import Link from 'next/link';
import { Button } from '@/shared/components/Button';
import { Card } from '@/shared/components/Card';
import { AppLayout } from '@/shared/layout/AppLayout';
import { routes } from '@/shared/constants/routes';

export default function HomePage() {
  return (
    <AppLayout>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-background">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20 lg:py-32">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <div className="inline-block px-4 py-1.5 bg-primary/10 text-primary rounded-full text-sm font-medium mb-6">
                NOW HIRING NURSES
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold text-foreground mb-6 leading-tight">
                Compassionate Care,{' '}
                <span className="text-primary">Professional Staffing</span>
              </h1>
              <p className="text-lg text-muted-foreground mb-8 max-w-xl">
                Connecting healthcare facilities with top-tier nursing professionals instantly.
                Experience reliable staffing that puts patient care first.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Link href={routes.workWithUs}>
                  <Button variant="primary" size="lg" className="w-full sm:w-auto">
                    <svg
                      className="w-5 h-5 mr-2 inline"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Request a Nurse
                  </Button>
                </Link>
                <Link href={routes.workWithUs}>
                  <Button variant="outline" size="lg" className="w-full sm:w-auto">
                    <svg
                      className="w-5 h-5 mr-2 inline"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"
                      />
                    </svg>
                    Join as a Nurse
                  </Button>
                </Link>
              </div>
              <div className="flex flex-wrap gap-6">
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-sm text-foreground">Fully Vetted Staff</span>
                </div>
                <div className="flex items-center space-x-2">
                  <svg
                    className="w-5 h-5 text-green-600"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M5 13l4 4L19 7"
                    />
                  </svg>
                  <span className="text-sm text-foreground">24/7 Support</span>
                </div>
              </div>
            </div>
            <div className="relative flex justify-center lg:justify-end [perspective:1400px]">
              <div
                className="group relative w-full max-w-lg origin-center rounded-[2rem] shadow-[0_28px_64px_-18px_rgba(15,23,42,0.35)] transition-[transform,box-shadow] duration-[680ms] ease-[cubic-bezier(0.23,1,0.32,1)] will-change-transform [transform-style:preserve-3d] [transform:rotateY(-10deg)_rotateX(3.5deg)_rotateZ(1.75deg)] hover:[transform:rotateY(0deg)_rotateX(0deg)_rotateZ(0deg)] hover:shadow-[0_36px_72px_-20px_rgba(15,23,42,0.28)] motion-reduce:transition-none motion-reduce:[transform:none] motion-reduce:hover:[transform:none]"
              >
                <div className="relative aspect-square overflow-hidden rounded-[2rem] bg-muted">
                  <Image
                    src="/images/hero-nurse-patient.jpg"
                    alt="Nurse and patient reviewing a patient intake form together in a bright clinic"
                    width={1002}
                    height={1024}
                    priority
                    quality={92}
                    sizes="(max-width: 1024px) 100vw, 480px"
                    className="h-full w-full object-cover object-center"
                    decoding="async"
                  />
                </div>
                <div className="pointer-events-none absolute bottom-5 left-5 rounded-xl bg-white p-4 shadow-lg ring-1 ring-black/5">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-green-100">
                      <svg
                        className="h-5 w-5 text-green-600"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                        aria-hidden
                      >
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    </div>
                    <div>
                      <p className="text-sm font-semibold text-foreground">Top Rated Service</p>
                      <p className="text-xs text-muted-foreground">Trusted by 500+ Clinics</p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Three-Step Process Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Simple, Fast, Reliable
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Get the staffing help you need in just three simple steps. Our streamlined process
              ensures you focus on what matters most—patient care.
            </p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">1. Post a Request</h3>
              <p className="text-muted-foreground">
                Create a job posting detailing your specific needs, shifts, and requirements in
                just a few minutes.
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">2. Match with Nurse</h3>
              <p className="text-muted-foreground">
                Our intelligent system instantly matches your request with qualified, vetted
                professionals nearby.
              </p>
            </Card>
            <Card className="p-8 text-center">
              <div className="w-16 h-16 bg-primary/10 rounded-lg flex items-center justify-center mx-auto mb-6">
                <svg
                  className="w-8 h-8 text-primary"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <h3 className="text-xl font-semibold mb-3">3. Get Care</h3>
              <p className="text-muted-foreground">
                The nurse arrives on time, fully prepared to provide the high-quality care your
                patients deserve.
              </p>
            </Card>
          </div>
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="border-b border-primary/15 py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-14">
            <div className="flex w-full justify-center">
              <div className="relative aspect-[1024/571] w-full max-w-xl overflow-hidden rounded-3xl bg-muted shadow-[0_20px_50px_-12px_rgba(15,23,42,0.18)] lg:max-w-none">
                <Image
                  src="/images/why-choose-care.jpg"
                  alt="Doctor and nurse reviewing patient information on a tablet in a hospital hallway"
                  width={1024}
                  height={571}
                  quality={92}
                  sizes="(max-width: 1024px) min(100vw, 36rem), 50vw"
                  className="h-full w-full object-cover object-center"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[42%] bg-gradient-to-t from-black/55 via-black/20 to-transparent"
                  aria-hidden
                />
              </div>
            </div>
            <div>
              <h2 className="mb-8 text-3xl font-bold text-foreground md:text-4xl">
                Why Choose CompassionCare?
              </h2>
              <div className="space-y-8">
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-green-100">
                    <svg
                      className="h-6 w-6 text-green-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M9 12.75 11.25 15 15 9.75m-3-7.036A11.959 11.959 0 0 1 3.598 6 11.99 11.99 0 0 0 3 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285Zm0 13.036h.008v.008H9v-.008Z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">Vetted Professionals</h3>
                    <p className="text-muted-foreground">
                      Every nurse in our network undergoes a rigorous screening process, including
                      background checks and license verification.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-blue-100">
                    <svg
                      className="h-6 w-6 text-blue-600"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M19.114 5.636a9 9 0 0 1 0 12.728M16.463 8.288a5.25 5.25 0 0 1 0 7.424M6.75 8.25l4.72-4.72a.75.75 0 0 1 1.28.53v15.88a.75.75 0 0 1-1.28.53l-4.72-4.72H4.51c-.88 0-1.704-.507-1.938-1.354A9 9 0 0 1 2.25 12c0-.83.112-1.633.322-2.396C2.806 8.756 3.63 8.25 4.51 8.25H6.75Z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">24/7 Dedicated Support</h3>
                    <p className="text-muted-foreground">
                      Healthcare never sleeps, and neither do we. Our support team is available
                      around the clock to assist you.
                    </p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/12">
                    <svg
                      className="h-6 w-6 text-primary"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      viewBox="0 0 24 24"
                      aria-hidden
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M13 10V3L4 14h7v7l9-11h-7z"
                      />
                    </svg>
                  </div>
                  <div>
                    <h3 className="mb-2 text-xl font-semibold">Fast Turnaround</h3>
                    <p className="text-muted-foreground">
                      Fill urgent open shifts in record time. Our platform is built for speed
                      without compromising quality.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-muted/50">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl md:text-4xl font-bold text-center mb-12">
            Trusted by Professionals
          </h2>
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="p-8">
              <div className="flex items-start space-x-4 mb-6">
                <svg
                  className="w-8 h-8 text-primary flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-muted-foreground italic">
                  &ldquo;CompassionCare provided us with an amazing nurse within hours. The platform
                  was incredibly easy to use, and the nurse was professional and integrated
                  seamlessly with our team.&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold">JD</span>
                </div>
                <div>
                  <p className="font-semibold">Jane Doe</p>
                  <p className="text-sm text-muted-foreground">Clinic Manager, City Health</p>
                </div>
              </div>
            </Card>
            <Card className="p-8">
              <div className="flex items-start space-x-4 mb-6">
                <svg
                  className="w-8 h-8 text-primary flex-shrink-0"
                  fill="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.996 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.984zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z" />
                </svg>
                <p className="text-muted-foreground italic">
                  &ldquo;I love the flexibility. I can pick up shifts that work around my schedule,
                  and the pay is competitive. The support team actually cares about the
                  nurses.&rdquo;
                </p>
              </div>
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
                  <span className="text-primary font-semibold">MS</span>
                </div>
                <div>
                  <p className="font-semibold">Mark Smith</p>
                  <p className="text-sm text-muted-foreground">Registered Nurse (RN)</p>
                </div>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* Mission Section */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid gap-0 rounded-none shadow-xl lg:grid-cols-2">
            <div className="rounded-none bg-primary p-12 text-primary-foreground">
              <h2 className="text-3xl md:text-4xl font-bold mb-6">Our Mission</h2>
              <p className="text-lg mb-6 opacity-90">
                At CompassionCare, we believe that quality healthcare begins with quality people.
                Our mission is to bridge the gap in healthcare staffing by connecting dedicated
                professionals with the facilities that need them most, ensuring every patient
                receives the compassionate care they deserve.
              </p>
              <Link href={routes.aboutUs}>
                <Button variant="secondary" size="md">
                  Learn more about us
                  <svg
                    className="w-5 h-5 ml-2 inline"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M9 5l7 7-7 7"
                    />
                  </svg>
                </Button>
              </Link>
            </div>
            <div className="relative h-full min-h-[280px] rounded-none bg-muted lg:min-h-0 lg:overflow-hidden lg:rounded-br-3xl lg:rounded-tr-3xl">
              <div className="relative h-full min-h-[280px] overflow-hidden rounded-none lg:absolute lg:inset-0 lg:min-h-0">
                <Image
                  src="/images/mission-team.png"
                  alt="Diverse team of medical professionals standing together"
                  width={762}
                  height={526}
                  quality={92}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="h-full min-h-[280px] w-full rounded-none object-cover object-top lg:min-h-0"
                />
              </div>
            </div>
          </div>
        </div>
      </section>
    </AppLayout>
  );
}

