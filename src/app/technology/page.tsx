import TechnologySection from '@/components/sections/Technology';

export const metadata = {
    title: 'Technology | AURA',
    description: 'Explore the advanced hardware behind the AURA sensor.',
};

export default function TechnologyPage() {
    return (
        <main className="min-h-screen pt-[100px]">
            <TechnologySection />
        </main>
    );
}
