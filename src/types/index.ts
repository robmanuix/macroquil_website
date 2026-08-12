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
  images: string[];
  specs: { label: string; value: string }[];
  featured?: boolean;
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
  logo: string;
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
