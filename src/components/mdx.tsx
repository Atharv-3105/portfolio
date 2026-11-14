import type { ComponentPropsWithoutRef, ReactNode } from "react";
import { Link } from "react-router";

type CalloutProps = { type?: "note" | "warn"; title?: string; children: ReactNode };

/** <Callout type="note|warn" title="optional">markdown</Callout> */
export function Callout({ type = "note", title, children }: CalloutProps) {
  if (type !== "note" && type !== "warn") {
    throw new Error(`<Callout type="${String(type)}"> is not supported. Use type="note" or type="warn".`);
  }
  return (
    <aside className="callout" data-type={type} aria-label={type === "warn" ? "Warning" : "Note"}>
      <p className="callout-label">{title ?? (type === "warn" ? "Heads up" : "Note")}</p>
      <div className="callout-body">{children}</div>
    </aside>
  );
}

type FigureProps = { src: string; alt: string; caption?: string; width?: number; height?: number };

/** <Figure src="/images/x.png" alt="what it shows" caption="optional caption" /> */
export function Figure({ src, alt, caption, width, height }: FigureProps) {
  if (!src) throw new Error("<Figure> needs a src");
  if (!alt) throw new Error(`<Figure src="${src}"> needs alt text describing the image`);
  return (
    <figure className="post-figure">
      <img src={src} alt={alt} width={width} height={height} loading="lazy" decoding="async" />
      {caption ? <figcaption>{caption}</figcaption> : null}
    </figure>
  );
}

function A({ href = "", children, ...rest }: ComponentPropsWithoutRef<"a">) {
  if (href.startsWith("/")) {
    return (
      <Link to={href} {...rest}>
        {children}
      </Link>
    );
  }
  if (href.startsWith("#")) {
    return (
      <a href={href} {...rest}>
        {children}
      </a>
    );
  }
  return (
    <a href={href} rel="noopener noreferrer" {...rest}>
      {children}
    </a>
  );
}

function Table(props: ComponentPropsWithoutRef<"table">) {
  return (
    <div className="table-wrap" role="region" aria-label="Table" tabIndex={0}>
      <table {...props} />
    </div>
  );
}

export const mdxComponents = { Callout, Figure, a: A, table: Table };
