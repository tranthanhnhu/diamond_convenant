import Link from "next/link";
import type { MDXComponents } from "mdx/types";
import { Callout } from "./Callout";

export const mdxComponents: MDXComponents = {
  h1: (props) => (
    <h1 className="mt-2 scroll-mt-24 text-3xl font-semibold tracking-tight text-ink" {...props} />
  ),
  h2: (props) => (
    <h2
      className="mt-12 scroll-mt-24 border-b border-line pb-2 text-2xl font-semibold tracking-tight text-ink"
      {...props}
    />
  ),
  h3: (props) => (
    <h3 className="mt-8 scroll-mt-24 text-xl font-semibold tracking-tight text-ink" {...props} />
  ),
  h4: (props) => <h4 className="mt-6 scroll-mt-24 text-lg font-semibold text-ink" {...props} />,
  p: (props) => <p className="mt-4 leading-7 text-muted" {...props} />,
  a: ({ href = "#", ...props }: React.ComponentProps<"a">) => {
    const external = href.startsWith("http");
    if (external) {
      return (
        <a
          href={href}
          target="_blank"
          rel="noopener noreferrer"
          className="font-medium text-violet-300 underline underline-offset-4 hover:text-violet-200"
          {...props}
        />
      );
    }
    return (
      <Link
        href={href}
        className="font-medium text-violet-300 underline underline-offset-4 hover:text-violet-200"
        {...props}
      />
    );
  },
  ul: (props) => <ul className="mt-4 list-disc space-y-2 pl-6 text-muted marker:text-violet" {...props} />,
  ol: (props) => <ol className="mt-4 list-decimal space-y-2 pl-6 text-muted marker:text-violet" {...props} />,
  li: (props) => <li className="leading-7" {...props} />,
  blockquote: (props) => (
    <blockquote className="mt-6 border-l-2 border-violet/50 pl-4 italic text-muted" {...props} />
  ),
  hr: () => <hr className="my-10 border-line" />,
  table: (props) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-line">
      <table className="w-full border-collapse text-sm" {...props} />
    </div>
  ),
  th: (props) => (
    <th
      className="border-b border-line bg-surface px-4 py-2.5 text-left font-semibold text-ink"
      {...props}
    />
  ),
  td: (props) => <td className="border-b border-line px-4 py-2.5 align-top text-muted" {...props} />,
  strong: (props) => <strong className="font-semibold text-ink" {...props} />,
  Callout,
};
