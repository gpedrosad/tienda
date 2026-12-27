"use client";

import React, { useEffect, useState } from "react";
import Link from "next/link";
import ProductCard, { CATALOG_GRID_SIZES, type ProductCardItem } from "@/app/components/ProductCard";
import Reveal from "@/app/components/Reveal";
import { buttonClasses } from "@/app/components/ui/Button";
import Chip, { chipRowClassName } from "@/app/components/ui/Chip";
import { foldText } from "@/lib/catalog-helpers";

const CATALOG_PREVIEW_LIMIT = 12;

export type HomeCategoryOption = {
  category: string;
  count: number;
  handle: string;
  href?: string;
};

interface HomeCatalogSectionProps {
  products: ProductCardItem[];
  categoryOptions: HomeCategoryOption[];
  allProductsHandle: string;
}

export default function HomeCatalogSection({
  products,
  categoryOptions,
  allProductsHandle,
}: HomeCatalogSectionProps) {
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string>("Todas");

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const categoryParam = params.get("cat");
    const searchParam = params.get("search")?.trim();
    const categoryExists = categoryOptions.some((option) => option.category === categoryParam);

    if (categoryParam && categoryExists) {
      setSelectedCategory(categoryParam);
    }

    if (searchParam) {
      setSearchTerm(searchParam);
      const nextUrl = new URL(window.location.href);
      nextUrl.searchParams.delete("search");
      window.history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
    }
  }, [categoryOptions]);

  useEffect(() => {
    const handleExternalSearch = (event: Event) => {
      const term = (event as CustomEvent<string>).detail?.trim() ?? "";
      setSearchTerm(term);
      setSelectedCategory("Todas");
    };

    window.addEventListener("ideamadera:search", handleExternalSearch);
    return () => window.removeEventListener("ideamadera:search", handleExternalSearch);
  }, []);

  const foldedSearch = foldText(searchTerm);
  const filteredProducts = products.filter((product) => {
    const matchesSearch =
      !foldedSearch ||
      foldText(product.name).includes(foldedSearch) ||
      foldText(product.category).includes(foldedSearch);
    const matchesCategory = selectedCategory === "Todas" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });
  const previewProducts = filteredProducts.slice(0, CATALOG_PREVIEW_LIMIT);
  const activeCategory = categoryOptions.find((option) => option.category === selectedCategory);
  const catalogHref = activeCategory
    ? (activeCategory.href ?? `/collections/${activeCategory.handle}`)
    : `/collections/${allProductsHandle}`;

  const handleCategoryChange = (category: string) => {
    setSelectedCategory(category);

    const nextUrl = new URL(window.location.href);
    if (category === "Todas") {
      nextUrl.searchParams.delete("cat");
    } else {
      nextUrl.searchParams.set("cat", category);
    }
    nextUrl.hash = "catalogo";
    window.history.replaceState(null, "", `${nextUrl.pathname}${nextUrl.search}${nextUrl.hash}`);
  };

  return (
    <section id="catalogo" className="max-w-7xl mx-auto scroll-mt-24 px-4 py-10">
      <Reveal as="header" className="mb-8">
        <h2 className="font-display text-3xl md:text-4xl tracking-tight text-ink text-balance font-semibold">
          Nuestro Catálogo
        </h2>
      </Reveal>

      <Reveal delay={80} className="mb-8 space-y-4">
        <div className="w-full">
          <input
            type="text"
            placeholder="Buscar productos..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="search-input w-full px-4 py-3 border border-ink/20 rounded-lg focus:outline-none focus:ring-2 focus:ring-ink/80 focus:border-ink"
          />
        </div>

        <div className={chipRowClassName} role="group" aria-label="Filtrar por categoría">
          <Chip active={selectedCategory === "Todas"} onClick={() => handleCategoryChange("Todas")}>
            Todas <span className="opacity-70">({products.length})</span>
          </Chip>
          {categoryOptions.map(({ category, count }) => (
            <Chip
              key={category}
              active={selectedCategory === category}
              onClick={() => handleCategoryChange(category)}
            >
              {category} <span className="opacity-70">({count})</span>
            </Chip>
          ))}
        </div>
      </Reveal>

      <p
        key={`${selectedCategory}-${searchTerm}-${filteredProducts.length}`}
        className="count-animate text-ink-muted mb-6"
      >
        {filteredProducts.length}{" "}
        {filteredProducts.length === 1 ? "producto" : "productos"} encontrados
      </p>

      <div
        key={`${selectedCategory}-${searchTerm}`}
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 sm:gap-6"
      >
        {previewProducts.map((product, index) => (
          <div
            key={product.id}
            className="product-enter"
            style={{ "--i": Math.min(index, 11) } as React.CSSProperties}
          >
            <ProductCard product={product} sizes={CATALOG_GRID_SIZES} />
          </div>
        ))}
      </div>

      {filteredProducts.length === 0 && (
        <Reveal className="text-center py-12">
          <p className="text-ink-muted text-lg">
            No se encontraron productos que coincidan con tu búsqueda.
          </p>
        </Reveal>
      )}

      <div className="mt-8">
        <Link href={catalogHref} className={buttonClasses({ variant: "secondary" })}>
          Ver todo el catálogo
        </Link>
      </div>
    </section>
  );
}
