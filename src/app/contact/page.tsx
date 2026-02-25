import ContactSection from '@/components/sections/Contact';

export const metadata = {
    title: 'Contact Us | AURA',
    description: 'Get in touch with the AURA support team.',
};

export default function ContactPage() {
    return (
        <main className="min-h-screen pt-[100px]">
            <ContactSection />
        </main>
    );
}
