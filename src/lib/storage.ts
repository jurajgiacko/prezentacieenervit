import { Presentation } from '@/types/slide';
import fs from 'fs/promises';
import path from 'path';

const DATA_DIR = path.join(process.cwd(), 'data', 'presentations');

async function ensureDir() {
  await fs.mkdir(DATA_DIR, { recursive: true });
}

export async function savePresentationData(presentation: Presentation): Promise<void> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, `${presentation.slug}.json`);
  await fs.writeFile(filePath, JSON.stringify(presentation, null, 2));
}

export async function getPresentationBySlug(slug: string): Promise<Presentation | null> {
  await ensureDir();
  const filePath = path.join(DATA_DIR, `${slug}.json`);
  try {
    const data = await fs.readFile(filePath, 'utf-8');
    return JSON.parse(data) as Presentation;
  } catch {
    return null;
  }
}

export async function getAllPresentations(): Promise<Presentation[]> {
  await ensureDir();
  const files = await fs.readdir(DATA_DIR);
  const presentations: Presentation[] = [];
  for (const file of files) {
    if (file.endsWith('.json')) {
      const data = await fs.readFile(path.join(DATA_DIR, file), 'utf-8');
      presentations.push(JSON.parse(data));
    }
  }
  return presentations.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
}

export async function slugExists(slug: string): Promise<boolean> {
  await ensureDir();
  try {
    await fs.access(path.join(DATA_DIR, `${slug}.json`));
    return true;
  } catch {
    return false;
  }
}

export async function generateUniqueSlug(base: string): Promise<string> {
  const slug = base
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');

  if (!(await slugExists(slug))) return slug;

  let counter = 2;
  while (await slugExists(`${slug}-${counter}`)) {
    counter++;
  }
  return `${slug}-${counter}`;
}

export async function incrementViewCount(slug: string): Promise<void> {
  const presentation = await getPresentationBySlug(slug);
  if (presentation) {
    presentation.viewCount = (presentation.viewCount || 0) + 1;
    await savePresentationData(presentation);
  }
}
