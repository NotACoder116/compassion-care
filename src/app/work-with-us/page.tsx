import { AppLayout } from '@/shared/layout/AppLayout';
import { Button } from '@/shared/components/Button';
import Link from 'next/link';
import { routes } from '@/shared/constants/routes';

export default function WorkWithUsPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6">
            Work With Us
          </h1>
          <p className="text-lg text-muted-foreground mb-8">
            Join CompassionCare and become part of a network of dedicated healthcare professionals.
            We offer flexible scheduling, competitive pay, and the support you need to excel in your
            career.
          </p>
          <div className="space-y-6 mb-8">
            <div>
              <h2 className="text-2xl font-semibold mb-3">For Nurses</h2>
              <p className="text-muted-foreground mb-4">
                Take control of your schedule and work when it suits you. Our platform connects you
                with healthcare facilities that need your expertise.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Flexible scheduling that fits your life</li>
                <li>Competitive pay rates</li>
                <li>24/7 support from our team</li>
                <li>Access to top healthcare facilities</li>
              </ul>
            </div>
            <div>
              <h2 className="text-2xl font-semibold mb-3">For Healthcare Facilities</h2>
              <p className="text-muted-foreground mb-4">
                Find qualified nursing professionals quickly and efficiently. Our streamlined
                process ensures you get the staff you need when you need them.
              </p>
              <ul className="list-disc list-inside space-y-2 text-muted-foreground mb-4">
                <li>Fast turnaround times</li>
                <li>Fully vetted professionals</li>
                <li>Easy-to-use platform</li>
                <li>Dedicated account support</li>
              </ul>
            </div>
          </div>
          <div className="flex flex-col sm:flex-row gap-4">
            <Link href={routes.login}>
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
        </div>
      </div>
    </AppLayout>
  );
}

