const NAME = "Your Name";
const BIO =
  "Designer and developer building thoughtful digital products.";
const CTA_LABEL = "Get in touch";
const CTA_HREF = "mailto:hello@example.com";

export default function Home() {
  return (
    <section
      className="flex min-h-screen w-full flex-col items-center justify-center bg-[#0c0c0c] px-6 py-24 font-sans"
      aria-label="Introduction"
    >
      <div className="mx-auto flex w-full max-w-2xl flex-col items-center text-center">
        <h1 className="text-4xl font-medium tracking-tight text-[#eceae6] sm:text-5xl md:text-6xl">
          {NAME}
        </h1>
        <p className="mt-6 max-w-lg text-lg leading-relaxed text-[#b8b5ad] sm:text-xl">
          {BIO}
        </p>
        <a
          href={CTA_HREF}
          className="mt-10 inline-flex h-12 items-center justify-center rounded-full border border-[#eceae6]/20 bg-transparent px-8 text-sm font-medium tracking-wide text-[#eceae6] transition-colors hover:border-[#eceae6]/40 hover:bg-[#eceae6]/5"
        >
          {CTA_LABEL}
        </a>
      </div>
    </section>
  );
}
