import MembershipsSection from '@/components/sections/Memberships';

export const metadata = {
    title: 'Memberships | AURA',
    description: 'Choose your AURA membership plan.',
};

export default function MembershipsPage() {
    return (
        <main className="min-h-screen pt-[100px]">
            <MembershipsSection />
        </main>
    );
}
