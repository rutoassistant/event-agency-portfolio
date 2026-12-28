// Public-asset image helpers.
//
// Next.js rewrites framework URLs (/_next, next/image, redirects) with the
// configured `basePath`, but hand-written "/img/..." strings are NOT
// rewritten. On GitHub Pages the site lives under /event-agency-portfolio/,
// so those paths need a build-time prefix. Set it at export-build time:
//
//   BASE_PATH=/event-agency-portfolio NEXT_PUBLIC_BASE=/event-agency-portfolio NEXT_EXPORT=1 next build
//
// Root hosts (Vercel, Cloudflare Pages, custom domain) build without
// NEXT_PUBLIC_BASE and the prefix is a no-op ("").

const BASE = process.env.NEXT_PUBLIC_BASE ?? "";

export function withBase(p) {
  return p && p.startsWith("/img/") ? `${BASE}${p}` : p;
}

export default function Photo({ src, alt, grad = "photo", className = "" }) {
  return (
    <div className={`photo ${grad} ${className}`} style={{ position: "relative" }}>
      <img
        src={withBase(src)}
        alt={alt}
        loading="lazy"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
      />
    </div>
  );
}

/** Bare <img> with the same base-path prefixing — for hero-style uses. */
export function Img({ src, alt, ...rest }) {
  return <img src={withBase(src)} alt={alt} {...rest} />;
}
