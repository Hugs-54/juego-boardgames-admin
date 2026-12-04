import React from "react";

// Mini-format de texte utilisé dans l'admin :
//   - un retour à la ligne = un saut de ligne
//   - **gras**
//   - [texte du lien](https://...)
// Rien n'est injecté en HTML brut : tout passe par React.

const TOKEN = /(\*\*[^*\n]+\*\*|\[[^\]\n]+\]\([^)\s]+\))/g;

function safeHref(href: string): string | null {
  if (/^https?:\/\//i.test(href) || /^mailto:/i.test(href)) return href;
  if (href.startsWith("/") && !href.startsWith("//")) return href;
  return null;
}

function renderInline(text: string, linkClassName: string) {
  return text.split(TOKEN).map((part, i) => {
    if (!part) return null;
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
    if (link) {
      const href = safeHref(link[2]);
      if (!href) return <React.Fragment key={i}>{link[1]}</React.Fragment>;
      const external = /^https?:\/\//i.test(href);
      return (
        <a
          key={i}
          href={href}
          className={linkClassName}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {link[1]}
        </a>
      );
    }
    return <React.Fragment key={i}>{part}</React.Fragment>;
  });
}

export default function RichText(props: {
  text: string;
  linkClassName?: string;
}) {
  const linkClassName =
    props.linkClassName ?? "underline underline-offset-2 hover:opacity-80";
  return (
    <>
      {props.text
        .trim()
        .split("\n")
        .map((line, i) => (
          <React.Fragment key={i}>
            {i > 0 && <br />}
            {renderInline(line, linkClassName)}
          </React.Fragment>
        ))}
    </>
  );
}
