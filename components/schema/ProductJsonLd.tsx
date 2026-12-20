import { SITE_URL } from "@/lib/site";

export function ProductJsonLd({
  name,
  description,
  url,
  brand,
  category,
  image,
  model,
  additionalProperty,
  subjectOf,
  areaServed,
  offers,
}: {
  name: string;
  description: string;
  url: string;
  brand?: string;
  category?: string;
  image?: string;
  model?: string;
  additionalProperty?: { name: string; value: string }[];
  subjectOf?: { name: string; url: string }[];
  areaServed?: string[];
  offers?: {
    price?: string;
    priceCurrency?: string;
    availability?: string;
  };
}) {
  const jsonLd: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "Product",
    name,
    description,
    url: url.startsWith("http") ? url : `${SITE_URL}${url}`,
  };
  if (brand) jsonLd.brand = { "@type": "Brand", name: brand };
  if (category) jsonLd.category = category;
  if (model) jsonLd.model = model;
  if (image) {
    jsonLd.image = image.startsWith("http") ? image : `${SITE_URL}${image}`;
  }
  if (additionalProperty && additionalProperty.length > 0) {
    jsonLd.additionalProperty = additionalProperty.map((prop) => ({
      "@type": "PropertyValue",
      name: prop.name,
      value: prop.value,
    }));
  }
  if (subjectOf && subjectOf.length > 0) {
    jsonLd.subjectOf = subjectOf.map((doc) => ({
      "@type": "DigitalDocument",
      name: doc.name,
      url: doc.url.startsWith("http") ? doc.url : `${SITE_URL}${doc.url}`,
    }));
  }
  if (areaServed && areaServed.length > 0) {
    jsonLd.areaServed = areaServed;
  }
  if (offers) {
    jsonLd.offers = {
      "@type": "Offer",
      ...(offers.price && { price: offers.price }),
      ...(offers.priceCurrency && { priceCurrency: offers.priceCurrency }),
      ...(offers.availability && { availability: offers.availability }),
    };
  }
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
    />
  );
}
