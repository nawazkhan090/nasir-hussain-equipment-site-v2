import { categories } from '../data/catalog'
import { imageManifest } from '../data/imageManifest'

export function slugify(s) {
  return s.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '')
}

// Returns the manifest image count for a category/brand pair.
export function imageCount(categoryId, brandSlug) {
  return imageManifest[`${categoryId}/${brandSlug}`] || 0
}

// Cover image path for a brand's first photo, or null if none exist.
export function brandCoverImage(categoryId, brandName) {
  const slug = slugify(brandName)
  const count = imageCount(categoryId, slug)
  if (count === 0) return null
  return `/images/brands/${categoryId}/${slug}-1.jpg`
}

// Cover image for an entire category = first brand (with photos) in that category.
export function categoryCoverImage(category) {
  for (const brand of category.brands) {
    const img = brandCoverImage(category.id, brand.name)
    if (img) return img
  }
  return null
}

// All gallery image paths for a brand.
export function brandGalleryImages(categoryId, brandName) {
  const slug = slugify(brandName)
  const count = imageCount(categoryId, slug)
  return Array.from({ length: count }, (_, i) => `/images/brands/${categoryId}/${slug}-${i + 1}.jpg`)
}

// Flattened "product" list: one product per brand-in-category.
// This is the working catalog for the /products pages until real SKU-level
// data is supplied.
export const products = categories.flatMap((category) =>
  category.brands.map((brand) => {
    const slug = slugify(brand.name)
    return {
      id: `${category.id}/${slug}`,
      categoryId: category.id,
      categoryName: category.name,
      categoryIcon: category.icon,
      brandSlug: slug,
      brandName: brand.name,
      name: brand.name,
      title: `${brand.name} \u2014 ${category.name}`,
      note: brand.note || '',
      description:
        brand.note ||
        `Genuine ${brand.name} products for ${category.name.toLowerCase()}, supplied and supported by Nasir Hussain Equipment Trading LLC.`,
      cover: brandCoverImage(category.id, brand.name),
      gallery: brandGalleryImages(category.id, brand.name),
    }
  })
)

export function getProduct(categoryId, brandSlug) {
  return products.find((p) => p.categoryId === categoryId && p.brandSlug === brandSlug)
}

export function getProductsByCategory(categoryId) {
  return products.filter((p) => p.categoryId === categoryId)
}
