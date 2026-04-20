import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompanyFormationDetailPage } from '@/components/company-formation/CompanyFormationDetailPage';
import { formationDetails } from '@/data/companyFormationData';

interface PageProps {
    params: Promise<{ type: string }>;
}

// Generate static params
export function generateStaticParams() {
    return Object.keys(formationDetails).map((type) => ({
        type,
    }));
}

// Metadata
export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
    const { type } = await params;

    console.log('generateMetadata params:', type);

    const formation = formationDetails[type as keyof typeof formationDetails];

    if (!formation) {
        return {
            title: 'Formation Type Not Found',
        };
    }

    return {
        title: `${formation.title} | Al Awamer Al Sareeah`,
        description: formation.description,
        openGraph: {
            title: formation.title,
            description: formation.description,
        },
        alternates: {
            canonical: `https://alawamer.com/company-formation/${type}`,
        },
    };
}

// Page
export default async function FormationTypePage({ params }: PageProps) {
    const { type } = await params;

    console.log('Page params:', type);

    if (!type) {
        console.log('❌ Missing type param');
        notFound();
    }

    const formation = formationDetails[type as keyof typeof formationDetails];

    if (!formation) {
        console.log(`❌ Invalid formation type: ${type}`);
        notFound();
    }

    console.log(`✅ Rendering formation type: ${type}`);

    return <CompanyFormationDetailPage formation={formation} />;
}