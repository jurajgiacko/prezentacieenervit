import { NextRequest, NextResponse } from 'next/server';
import { v4 as uuidv4 } from 'uuid';
import { savePresentationData, generateUniqueSlug, getAllPresentations } from '@/lib/storage';
import type { Presentation, Locale } from '@/types/slide';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { partnerName, partnerLogoUrl, locale, selectedSlideIds, salesPerson } = body;

    if (!partnerName || !selectedSlideIds?.length) {
      return NextResponse.json({ error: 'Missing required fields' }, { status: 400 });
    }

    const slug = await generateUniqueSlug(partnerName);
    const presentation: Presentation = {
      id: uuidv4(),
      slug,
      partnerName,
      partnerLogoUrl: partnerLogoUrl || null,
      locale: (locale || 'cs') as Locale,
      selectedSlideIds,
      salesPerson: salesPerson || '',
      createdAt: new Date().toISOString(),
      viewCount: 0,
    };

    await savePresentationData(presentation);

    const baseUrl = request.headers.get('x-forwarded-host')
      ? `https://${request.headers.get('x-forwarded-host')}`
      : new URL(request.url).origin;

    return NextResponse.json({
      url: `${baseUrl}/${slug}`,
      slug,
      id: presentation.id,
    });
  } catch (error) {
    console.error('Error creating presentation:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}

export async function GET() {
  try {
    const presentations = await getAllPresentations();
    return NextResponse.json(presentations);
  } catch (error) {
    console.error('Error fetching presentations:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
