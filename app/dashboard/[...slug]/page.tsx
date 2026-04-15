export default async function GenericPage({ params }: { params: Promise<{ slug: string[] }> }) {
  const { slug } = await params;
  const pageName = slug.join(' ');
  return (
    <div style={{ padding: '2rem' }}>
      <h1>{pageName}</h1>
      <p>This page is currently under development.</p>
    </div>
  );
}
