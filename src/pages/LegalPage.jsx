/** Standalone page for a legal document, so ads and landing pages have a URL to link to. */
export default function LegalPage({ title, children }) {
  return (
    <main className="flex-1 bg-[#faf9f7]">
      <section className="bg-[#1a1612] px-6 py-16 lg:px-24">
        <h1 className="mx-auto max-w-3xl font-serif text-4xl font-light text-white md:text-5xl">{title}</h1>
      </section>
      <section className="px-6 py-14 lg:px-24">
        <div className="mx-auto max-w-3xl">{children}</div>
      </section>
    </main>
  )
}
