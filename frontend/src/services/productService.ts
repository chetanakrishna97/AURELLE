
import api from "./api";

export interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  image: string;
  rating: number;
  reviews: number;
  originalPrice?: number;
  description?: string;
  images?: string[];
  variants?: {
    id: string;
    size: string;
    color: string;
    stock_quantity: number;
  }[];
  category?: any;
}

function formatProduct(item: any): Product {
  const images = item.images ?? [];
  const variants = item.variants ?? [];

  return {
    id: item.id,
    name: item.name,
    slug: item.slug,
    price: Number(item.base_price),
    image:
      images.find((img: any) => img.is_primary)?.image_url ??
      images[0]?.image_url ??
      "",
    rating: 0,
    reviews: 0,
    description: item.description ?? "",
    images: images.map((img: any) => img.image_url),
    variants,
    category: item.category,
  };
}

export async function getProducts(): Promise<Product[]> {
  const response = await api.get("products/");
  const data = response.data.results ?? response.data;

  return data.map(formatProduct);
}

export async function getProductById(id: string): Promise<Product> {
  const response = await api.get(`products/${id}/`);
  return formatProduct(response.data);
}
