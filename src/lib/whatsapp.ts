import { site } from "@/config";

export function waLink(message: string): string {
  return `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(message)}`;
}

export function productMessage(producto: string): string {
  return site.whatsapp.messages.product.replace("{producto}", producto.toLowerCase());
}
