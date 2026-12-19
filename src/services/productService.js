export const ALLOWED_BRANDS = [
  "maybelline",
  "nyx",
  "revlon",
  "covergirl",
  "l'oreal",
];
export const fetchApiProducts = async () => {
  const response = await fetch(
    "https://makeup-api.herokuapp.com/api/v1/products.json",
  );
  if (!response.ok) {
    throw new Error("Failed to fetch products");
  }
  const data = await response.json();
  return data
    .map((p) => ({
      uid: `api-${p.id}`,
      id: p.id,
      name: p.name,
      brand: p.brand,
      price: parseFloat(p.price),
      image: p.image_link,
      type: p.product_type,
      description: p.description,
      rating: p.rating,
      tags: p.tag_list,
      source: "api",
    }))
    .filter((product) => ALLOWED_BRANDS.includes(product.brand?.toLowerCase()))
    .filter((product) => product.price > 0); // Filter out products with price <= 0
};
