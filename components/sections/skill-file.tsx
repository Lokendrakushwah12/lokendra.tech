"use client";

import { Fragment } from "react";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";

// Front matter is the block between the first two `---` lines. GitHub shows it
// as a small table above the document, so the preview does the same.
function split(text: string) {
  const match = /^---\r?\n([\s\S]*?)\r?\n---[ \t]*\r?\n?/.exec(text);
  if (!match) return { meta: [] as [string, string][], body: text };
  const meta: [string, string][] = [];
  for (const line of match[1].split(/\r?\n/)) {
    const pair = /^([A-Za-z][\w-]*):\s*(.*)$/.exec(line);
    if (pair) meta.push([pair[1], pair[2]]);
    // an indented line continues the value above it
    else if (meta.length && line.trim())
      meta[meta.length - 1][1] += ` ${line.trim()}`;
  }
  const tidy = (value: string) =>
    value
      .replace(/^[>|][+-]?\s*/, "")
      .replace(/^(["'])(.*)\1$/, "$2")
      .trim();
  return {
    meta: meta.map(([key, value]) => [key, tidy(value)] as [string, string]),
    body: text.slice(match[0].length),
  };
}

export default function SkillFile({
  text,
  base,
}: {
  text: string;
  /** where the file was read from, so its relative links and images resolve */
  base: string;
}) {
  const { meta, body } = split(text);
  const resolve = (url: unknown) => {
    if (typeof url !== "string" || !url) return undefined;
    try {
      const resolved = new URL(url, base);
      return /^(https?|mailto):$/.test(resolved.protocol)
        ? resolved.href
        : undefined;
    } catch {
      return undefined;
    }
  };

  return (
    // contain-inline-size: the scroll area sizes itself to its content, so
    // without this one long code line or table would widen the whole dialog
    // instead of scrolling inside its own block
    <div className="break-words [contain:inline-size]">
      {meta.length > 0 && (
        <dl className="mb-6 grid grid-cols-[6.5rem_minmax(0,1fr)] border border-dashed text-[13px] [&>*:nth-last-child(n+3)]:border-b">
          {meta.map(([key, value]) => (
            <Fragment key={key}>
              <dt className="border-dashed border-r px-3 py-2 font-medium text-foreground">
                {key}
              </dt>
              <dd className="border-dashed px-3 py-2 text-muted-foreground">
                {value}
              </dd>
            </Fragment>
          ))}
        </dl>
      )}
      <div className="prose prose-sm prose-gray dark:prose-invert max-w-none prose-headings:font-medium prose-headings:tracking-tight prose-h1:text-xl prose-h2:text-lg prose-h3:text-base prose-a:font-normal prose-strong:font-medium prose-code:font-normal prose-code:before:content-none prose-code:after:content-none prose-pre:bg-muted prose-pre:text-foreground/80 prose-img:rounded-md [&_table]:block [&_table]:overflow-x-auto">
        {/* Markdown only: raw HTML in the file is shown as text, never run. */}
        <ReactMarkdown
          remarkPlugins={[remarkGfm]}
          components={{
            a: ({ href, children }) => (
              <a href={resolve(href)} target="_blank" rel="noopener noreferrer">
                {children}
              </a>
            ),
            img: ({ src, alt }) => (
              // eslint-disable-next-line @next/next/no-img-element -- remote file's own images, unknown size
              <img src={resolve(src)} alt={alt ?? ""} loading="lazy" />
            ),
          }}
        >
          {body}
        </ReactMarkdown>
      </div>
    </div>
  );
}
