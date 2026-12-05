export default async function JournalPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  return (
    <section className="bg-warm min-h-[60vh] pt-[108px] md:pt-[124px] pb-20 px-[var(--page-gutter)]">
      <div className="max-w-[var(--content-max)] mx-auto">
        <h1 className="type-display text-primary">Journal: {slug} - Coming Soon</h1>
      </div>
    </section>
  );
}
