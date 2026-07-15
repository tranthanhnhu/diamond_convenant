import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight, ArrowLeft, ArrowRight } from "lucide-react";
import { getDocSource, getDocSlugs, extractToc } from "@/lib/docs";
import { findDoc, getAdjacent } from "@/lib/docs-nav";
import { compileDocMdx } from "@/lib/mdx";
import { mdxComponents } from "@/components/docs/mdx-components";
import { Toc } from "@/components/docs/Toc";

export function generateStaticParams() {
  return getDocSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const source = getDocSource(slug);
  if (!source) return {};
  return {
    title: source.meta.title,
    description: source.meta.description,
  };
}

export default async function DocPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const source = getDocSource(slug);
  if (!source) notFound();

  const navItem = findDoc(slug);
  const { prev, next } = getAdjacent(slug);
  const toc = extractToc(source.content);
  const Content = await compileDocMdx(source.content);

  return (
    <div className="xl:grid xl:grid-cols-[minmax(0,1fr)_200px] xl:gap-12">
      <article className="min-w-0 max-w-3xl">
        <nav className="flex items-center gap-1.5 text-sm text-faint">
          <Link href="/docs" className="hover:text-muted">
            Docs
          </Link>
          {navItem && (
            <>
              <ChevronRight className="h-3.5 w-3.5" />
              <span className="text-faint">{navItem.group}</span>
            </>
          )}
          <ChevronRight className="h-3.5 w-3.5" />
          <span className="text-muted">{source.meta.title}</span>
        </nav>

        <header className="mt-4">
          <h1 className="text-4xl font-semibold tracking-tight text-ink">{source.meta.title}</h1>
          {source.meta.description && (
            <p className="mt-3 text-lg text-muted">{source.meta.description}</p>
          )}
        </header>

        <div className="mt-8">
          <Content components={mdxComponents} />
        </div>

        <div className="mt-16 grid gap-4 border-t border-line pt-8 sm:grid-cols-2">
          {prev ? (
            <Link
              href={`/docs/${prev.slug}`}
              className="group flex flex-col gap-1 rounded-xl border border-line p-4 transition-colors hover:border-violet/40"
            >
              <span className="flex items-center gap-1 text-xs text-faint">
                <ArrowLeft className="h-3.5 w-3.5" /> Previous
              </span>
              <span className="text-sm font-medium text-ink group-hover:text-violet-200">
                {prev.title}
              </span>
            </Link>
          ) : (
            <span />
          )}
          {next && (
            <Link
              href={`/docs/${next.slug}`}
              className="group flex flex-col items-end gap-1 rounded-xl border border-line p-4 text-right transition-colors hover:border-violet/40"
            >
              <span className="flex items-center gap-1 text-xs text-faint">
                Next <ArrowRight className="h-3.5 w-3.5" />
              </span>
              <span className="text-sm font-medium text-ink group-hover:text-violet-200">
                {next.title}
              </span>
            </Link>
          )}
        </div>
      </article>

      <div className="hidden xl:block">
        <Toc items={toc} />
      </div>
    </div>
  );
}
