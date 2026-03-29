import { createClient } from '@sanity/client';
import imageUrlBuilder from '@sanity/image-url';
import type { SanityImageSource } from '@sanity/image-url/lib/types/types';

export const sanityClient = createClient({
  projectId: 'l0qxjsg3',
  dataset: 'production',
  apiVersion: '2024-01-01',
  useCdn: false,
});

const builder = imageUrlBuilder(sanityClient);

export function urlFor(source: SanityImageSource) {
  return builder.image(source);
}

export type SanityProject = {
  _id: string;
  title: string;
  category: string;
  description: string;
  mainImage: SanityImageSource;
  gallery: SanityImageSource[];
  order: number;
};

export async function getProjects(): Promise<SanityProject[]> {
  return sanityClient.fetch(
    `*[_type == "project"] | order(order asc) {
      _id,
      title,
      category,
      description,
      mainImage,
      gallery,
      order
    }`
  );
}

export type SanityProduct = {
  _id: string;
  title: string;
  sku: string;
  category: string;
  subcategory: string;
  desc: string;
  image: SanityImageSource;
  secondaryImage?: SanityImageSource;
  material: string;
  certification: string[];
  specs: { label: string; value: string }[];
  features: string[];
  order: number;
};

export async function getProducts(): Promise<SanityProduct[]> {
  return sanityClient.fetch(
    `*[_type == "product"] | order(order asc) {
      _id,
      title,
      sku,
      category,
      subcategory,
      desc,
      image,
      secondaryImage,
      material,
      certification,
      specs,
      features,
      order
    }`
  );
}

export type SanityService = {
  _id: string;
  title: string;
  tag: string;
  desc: string;
  services: string[];
  image?: SanityImageSource;
  ctaLabel?: string;
  ctaLink?: string;
  order: number;
};

export async function getServices(): Promise<SanityService[]> {
  return sanityClient.fetch(
    `*[_type == "service"] | order(order asc) {
      _id,
      title,
      tag,
      desc,
      services,
      image,
      ctaLabel,
      ctaLink,
      order
    }`
  );
}
