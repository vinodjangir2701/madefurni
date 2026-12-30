function makeText(defaultTag, className) {
  return function Text({ as, className: extra = "", children, ...props }) {
    const Tag = as ?? defaultTag;
    return (
      <Tag className={`${className} ${extra}`} {...props}>
        {children}
      </Tag>
    );
  };
}

export const Display = makeText("h1", "text-display text-ink");
export const H1 = makeText("h1", "text-h1 text-ink");
export const H2 = makeText("h2", "text-h2 text-ink");
export const H3 = makeText("h3", "text-h3 text-ink");
export const H4 = makeText("h4", "text-h4 text-ink");
export const BodyLarge = makeText("p", "text-body-lg text-ink/80");
export const Body = makeText("p", "text-body text-ink/70");
export const BodySmall = makeText("p", "text-body-sm text-ink/60");
export const Caption = makeText("span", "text-caption");
export const Label = makeText("span", "text-label");
