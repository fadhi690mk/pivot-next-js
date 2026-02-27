import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { CompanyFormationDetailPage } from '@/components/company-formation/CompanyFormationDetailPage';
import { formationDetails } from '@/data/companyFormationData';

interface PageProps {
    params: { type: string };
}

// Generate static params for all formation types
export function generateStaticParams() {
    return Object.keys(formationDetails).map((type) => ({
        type,
    }));
}

// SEO Metadata
export function generateMetadata({ params }: PageProps): Metadata {
    const formation = formationDetails[params.type];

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
            canonical: `https://alawamer.com/company-formation/${params.type}`,
        },
    };
}

export default function FormationTypePage({ params }: PageProps) {
    const formation = formationDetails[params.type];

    if (!formation) {
        notFound();
    }

    return <CompanyFormationDetailPage formation={formation} />;
}
