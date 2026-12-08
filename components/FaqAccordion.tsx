import FaqAccordionCards from "@/components/FaqAccordionCards";

type FaqItem = { q: string; a: string };

export default function FaqAccordion({ items }: { items: FaqItem[] }) {
  return <FaqAccordionCards items={items} />;
}
