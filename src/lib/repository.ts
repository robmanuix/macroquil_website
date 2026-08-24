import { products } from "../data/mock/products";
import { categories } from "../data/mock/categories";
import { brands } from "../data/mock/brands";
import { branches } from "../data/mock/branches";
import { mainNav } from "../data/mock/nav";
import { site } from "../data/mock/site";

// Capa de acceso a datos. Hoy lee de los mocks en src/data/mock; cuando se
// integre Odoo/WordPress, solo cambia el cuerpo de estas funciones (a fetch
// contra la API real) — páginas y componentes no se modifican.

export function getAllProducts() {
  return products;
}

export function getFeaturedProducts() {
  return products.filter((p) => p.featured);
}

export function getProductBySlug(slug: string) {
  return products.find((p) => p.slug === slug);
}

export function getProductsByCategory(categoryId: string) {
  return products.filter((p) => p.categoryId === categoryId);
}

export function getAllCategories() {
  return categories;
}

export function getCategoryById(id: string) {
  return categories.find((c) => c.id === id);
}

export function getAllBrands() {
  return brands;
}

export function getBrandBySlug(slug: string) {
  return brands.find((b) => b.slug === slug);
}

export function getAllBranches() {
  return branches;
}

export function getMainNav() {
  return mainNav;
}

export function getSiteInfo() {
  return site;
}
