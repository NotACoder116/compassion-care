import { AppLayout } from '@/shared/layout/AppLayout';
import { Button } from '@/shared/components/Button';
import Link from 'next/link';
import { routes } from '@/shared/constants/routes';
import { Card } from '@/shared/components/Card';

export default function ClientHubPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-4xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Client Hub
          </h1>
          <p className="text-lg text-muted-foreground mb-12 text-center">
            Access your dashboard and manage your staffing needs
          </p>

          <div className="grid md:grid-cols-2 gap-6 mb-8">
            <Card className="p-8">
              <h2 className="text-2xl font-semibold mb-4">For Healthcare Facilities</h2>
              <p className="text-muted-foreground mb-6">
                Manage your staffing requests, view active shifts, and access your account
                information all in one place.
              </p>
              <Link href={routes.login}>
                <Button variant="primary" className="w-full">
                  Log In to Client Portal
                </Button>
              </Link>
            </Card>
            <Card className="p-8">
              <h2 className="text-2xl font-semibold mb-4">New to CompassionCare?</h2>
              <p className="text-muted-foreground mb-6">
                Join our network of healthcare facilities and start finding qualified nursing
                professionals today.
              </p>
              <Link href={routes.workWithUs}>
                <Button variant="outline" className="w-full">
                  Get Started
                </Button>
              </Link>
            </Card>
          </div>

          <Card className="p-8">
            <h2 className="text-2xl font-semibold mb-4">Features</h2>
            <div className="grid md:grid-cols-2 gap-6">
              <div>
                <h3 className="font-semibold mb-2">Post Requests</h3>
                <p className="text-sm text-muted-foreground">
                  Create and manage staffing requests with detailed requirements and scheduling
                  preferences.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Track Shifts</h3>
                <p className="text-sm text-muted-foreground">
                  Monitor active shifts, view history, and manage upcoming assignments all in one
                  dashboard.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">Manage Nurses</h3>
                <p className="text-sm text-muted-foreground">
                  View nurse profiles, ratings, and credentials to make informed staffing decisions.
                </p>
              </div>
              <div>
                <h3 className="font-semibold mb-2">24/7 Support</h3>
                <p className="text-sm text-muted-foreground">
                  Get help whenever you need it with our round-the-clock support team.
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </AppLayout>
  );
}

