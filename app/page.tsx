import { BundleBuilder } from "@/components/bundle/BundleBuilder";
import { getCatalog } from "@/lib/bundle/catalog";

export default function Home() {
  const catalog = getCatalog();

  return <BundleBuilder catalog={catalog} />;
}
