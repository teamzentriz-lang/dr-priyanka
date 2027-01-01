import { notFound } from 'next/navigation';
import SEOPageRenderer from '@/components/seo/SEOPageRenderer';

export const dynamic = 'force-dynamic';

export default async function Page({ params }) {
  const slug = params.slug.map(encodeURIComponent).join('/');
  const baseUrl = process.env.ZENTRIX_API_URL?.replace(/\/+$/, '');

  if (!baseUrl) {
    throw new Error('ZENTRIX_API_URL is missing from .env');
  }

  const response = await fetch(
    `${baseUrl}/api/seo/priyanka/${slug}`,
    { cache: 'no-store' }
  );

  if (!response.ok) {
    console.error(
      'Zentrix SEO API failed:',
      response.status,
      await response.text()
    );
    notFound();
  }

  const { page } = await response.json();
  return <SEOPageRenderer page={page} />;
}