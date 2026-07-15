import { evaluate } from "@mdx-js/mdx";
import type { MDXComponents } from "mdx/types";
import type { ComponentType } from "react";
import * as runtime from "react/jsx-runtime";
import * as devRuntime from "react/jsx-dev-runtime";
import remarkGfm from "remark-gfm";
import rehypeSlug from "rehype-slug";
import rehypePrettyCode from "rehype-pretty-code";
import rehypeAutolinkHeadings from "rehype-autolink-headings";

const rehypePrettyCodeOptions = {
  theme: "github-dark-default" as const,
  keepBackground: false,
};

/**
 * Compile MDX source with the JSX runtime that matches NODE_ENV.
 *
 * next-mdx-remote always used the production runtime, which React 19 rejects
 * in `next dev` ("Attempted to render … without development properties").
 */
export async function compileDocMdx(
  source: string,
): Promise<ComponentType<{ components?: MDXComponents }>> {
  const development = process.env.NODE_ENV !== "production";
  const jsxRuntime = development ? devRuntime : runtime;

  const { default: Content } = await evaluate(source, {
    ...jsxRuntime,
    development,
    remarkPlugins: [remarkGfm],
    rehypePlugins: [
      rehypeSlug,
      [rehypePrettyCode, rehypePrettyCodeOptions],
      [rehypeAutolinkHeadings, { behavior: "wrap" }],
    ],
  });

  return Content as ComponentType<{ components?: MDXComponents }>;
}
