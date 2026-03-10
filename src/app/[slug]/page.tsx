import { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getPresentationBySlug, incrementViewCount } from '@/lib/storage';
import PresentationViewer from '@/components/PresentationViewer';

interface Props {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const presentation = await getPresentationBySlug(slug);
  if (!presentation) {
    return { title: 'Presentation Not Found' };
  }
  return {
    title: `${presentation.partnerName} × ENERVIT`,
    description: `B2B prezentace pro ${presentation.partnerName} — ENERVIT sportovní výživa`,
    openGraph: {
      title: `${presentation.partnerName} × ENERVIT`,
      description: `B2B prezentace pro ${presentation.partnerName}`,
      type: 'website',
    },
  };
}

export default async function PresentationPage({ params }: Props) {
  const { slug } = await params;
  const presentation = await getPresentationBySlug(slug);

  if (!presentation) {
    notFound();
  }

  await incrementViewCount(slug);

  return (
    <PresentationViewer
      slideIds={presentation.selectedSlideIds}
      locale={presentation.locale}
      partnerLogo={presentation.partnerLogoUrl}
      partnerName={presentation.partnerName}
      salesPerson={presentation.salesPerson}
    />
  );
}
