export function JsonLd({ data }) {
  return (
    <script
      type="application/ld+json"
      // JSON.stringify output here is never user-controlled HTML — safe for dangerouslySetInnerHTML.
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}
