import { AppLayout } from '@/shared/layout/AppLayout';
import { Card } from '@/shared/components/Card';

export default function FAQPage() {
  const faqs = [
    {
      question: 'How quickly can I get a nurse?',
      answer:
        'Our platform is designed for speed. Most requests are matched with qualified nurses within hours, and urgent requests can often be filled the same day.',
    },
    {
      question: 'What qualifications do your nurses have?',
      answer:
        'All nurses in our network are fully licensed and undergo rigorous background checks, license verification, and credentialing before being approved to work.',
    },
    {
      question: 'How does the payment process work?',
      answer:
        'For healthcare facilities, we offer flexible payment terms. For nurses, payments are processed weekly via direct deposit. All rates are clearly communicated upfront.',
    },
    {
      question: 'Can I schedule recurring shifts?',
      answer:
        'Yes! Our platform supports both one-time and recurring shift requests. You can set up regular schedules that automatically match with available nurses.',
    },
    {
      question: 'What kind of support do you provide?',
      answer:
        'We offer 24/7 support for both facilities and nurses. Our team is available to help with scheduling, technical issues, or any questions you may have.',
    },
    {
      question: 'How do I get started?',
      answer:
        'Simply create an account, complete your profile, and you can start posting requests or applying for shifts immediately. Our onboarding process is quick and straightforward.',
    },
  ];

  return (
    <AppLayout>
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <div className="max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-bold text-foreground mb-6 text-center">
            Frequently Asked Questions
          </h1>
          <p className="text-lg text-muted-foreground mb-12 text-center">
            Find answers to common questions about our services
          </p>
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <Card key={index} className="p-6">
                <h2 className="text-xl font-semibold mb-3">{faq.question}</h2>
                <p className="text-muted-foreground">{faq.answer}</p>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}

