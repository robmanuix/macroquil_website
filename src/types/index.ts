export interface Product {
  id: string;
  slug: string;
  sku: string;
  name: string;
  brand: string; // Brand["slug"]
  categoryId: string; // Category["id"]
  shortDescription: string;
  description: string;
  price?: number;
  images: ImageMetadata[];
  specs: { label: string; value: string }[];
  featured?: boolean;
  // Contenido dummy hasta que Odoo exponga precio/flag promocional real
  // (ver alcance de la API — Bloque 3 no lo cubre todavía).
  promo?: boolean;
}

export interface Category {
  id: string;
  slug: string;
  name: string;
  icon: string;
}

export interface Brand {
  id: string;
  slug: string;
  name: string;
  logo: ImageMetadata;
}

export interface Branch {
  id: string;
  name: string;
  address: string;
  phone: string;
  schedule: string;
}

export interface NavItem {
  label: string;
  href?: string; // ausente cuando el item solo despliega un dropdown (fase 1: visual, no funcional)
  icon?: string;
  dropdown?: boolean;
}
