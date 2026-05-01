import { AppLayout } from '@/shared/layout/AppLayout';
import { Card } from '@/shared/components/Card';
import Link from 'next/link';
import { routes } from '@/shared/constants/routes';
import { Button } from '@/shared/components/Button';

export default function AboutUsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            About Us
          </h1>
          <p className="text-lg text-muted-foreground mb-12 text-center max-w-2xl mx-auto">
            Learn more about CompassionCare and our mission to transform healthcare staffing
          </p>

          <div className="space-y-12">
            <section>
              <h2 className="text-3xl font-semibold mb-4">Our Story</h2>
              <p className="text-muted-foreground mb-4">
                CompassionCare was founded with a simple yet powerful vision: to bridge the gap
                between healthcare facilities in need of qualified staff and dedicated nursing
                professionals seeking meaningful work opportunities.
              </p>
              <p className="text-muted-foreground">
                We recognized that the healthcare industry was facing a critical staffing challenge,
                and traditional staffing agencies were often slow, expensive, and disconnected from
                the needs of both facilities and nurses. Our platform was designed to change that.
              </p>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Our Mission</h2>
              <p className="text-muted-foreground mb-4">
                At CompassionCare, we believe that quality healthcare begins with quality people.
                Our mission is to:
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Connect healthcare facilities with top-tier nursing professionals instantly</li>
                <li>Provide nurses with flexible, rewarding work opportunities</li>
                <li>Ensure every patient receives the compassionate care they deserve</li>
                <li>Support both facilities and nurses with 24/7 dedicated assistance</li>
              </ul>
            </section>

            <section>
              <h2 className="text-3xl font-semibold mb-4">Our Values</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Compassion</h3>
                  <p className="text-muted-foreground">
                    We care deeply about the well-being of patients, nurses, and healthcare
                    facilities.
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Excellence</h3>
                  <p className="text-muted-foreground">
                    We maintain the highest standards in everything we do, from vetting nurses to
                    supporting our clients.
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Innovation</h3>
                  <p className="text-muted-foreground">
                    We leverage technology to create seamless, efficient solutions for healthcare
                    staffing.
                  </p>
                </Card>
                <Card className="p-6">
                  <h3 className="text-xl font-semibold mb-2">Integrity</h3>
                  <p className="text-muted-foreground">
                    We operate with transparency, honesty, and a commitment to doing what&apos;s
                    right.
                  </p>
                </Card>
              </div>
            </section>

            <section className="text-center">
              <h2 className="text-3xl font-semibold mb-4">Join Us</h2>
              <p className="text-muted-foreground mb-6">
                Whether you&apos;re a healthcare facility looking for staff or a nurse seeking
                opportunities, we&apos;d love to have you as part of the CompassionCare community.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link href={routes.workWithUs}>
                  <Button variant="primary" size="lg">
                    Get Started
                  </Button>
                </Link>
                <Link href={routes.contactUs}>
                  <Button variant="outline" size="lg">
                    Contact Us
                  </Button>
                </Link>
              </div>
            </section>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

