import Catalog from "@/components/Catalog/Catalog";
import { Suspense } from "react";

export default function CatalogPage() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <Catalog />
    </Suspense>
  );
}
