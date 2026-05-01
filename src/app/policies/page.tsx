import { AppLayout } from '@/shared/layout/AppLayout';
import { Card } from '@/shared/components/Card';

export default function PoliciesPage() {
  return (
    <AppLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Policies
          </h1>
          <p className="text-lg text-muted-foreground mb-12 text-center">
            Our policies and terms of service
          </p>

          <div className="space-y-6">
            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Privacy Policy</h2>
              <p className="text-muted-foreground mb-4">
                At CompassionCare, we take your privacy seriously. This Privacy Policy explains how
                we collect, use, disclose, and safeguard your information when you use our
                platform.
              </p>
              <h3 className="text-xl font-semibold mb-2">Information We Collect</h3>
              <p className="text-muted-foreground mb-4">
                We collect information that you provide directly to us, including your name, email
                address, phone number, professional credentials, and any other information you choose
                to provide.
              </p>
              <h3 className="text-xl font-semibold mb-2">How We Use Your Information</h3>
              <p className="text-muted-foreground">
                We use the information we collect to provide, maintain, and improve our services,
                process transactions, send you communications, and comply with legal obligations.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Terms of Service</h2>
              <p className="text-muted-foreground mb-4">
                By accessing and using CompassionCare, you agree to be bound by these Terms of
                Service.
              </p>
              <h3 className="text-xl font-semibold mb-2">User Responsibilities</h3>
              <p className="text-muted-foreground mb-4">
                Users are responsible for maintaining the confidentiality of their account
                credentials and for all activities that occur under their account.
              </p>
              <h3 className="text-xl font-semibold mb-2">Service Availability</h3>
              <p className="text-muted-foreground">
                We strive to provide continuous access to our platform, but we do not guarantee
                uninterrupted or error-free service. We reserve the right to modify or discontinue
                the service at any time.
              </p>
            </Card>

            <Card className="p-6">
              <h2 className="text-2xl font-semibold mb-4">Cookie Policy</h2>
              <p className="text-muted-foreground">
                We use cookies and similar tracking technologies to track activity on our platform
                and hold certain information. You can instruct your browser to refuse all cookies or
                to indicate when a cookie is being sent.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

