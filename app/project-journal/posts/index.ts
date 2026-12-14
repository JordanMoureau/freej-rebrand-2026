import type { JournalPost } from "./types";

import alpharetta from "./freelance-jordan-in-alpharetta";
import localSeo from "./local-seo-before-a-redesign";
import ecommerceSeo from "./more-clicks-lower-average-position";
import websiteStrategy from "./when-to-rebuild-a-website";

export const posts: JournalPost[] = [
  alpharetta,
  localSeo,
  ecommerceSeo,
  websiteStrategy,
];

export function getPostBySlug(slug: string) {
  return posts.find((post) => post.slug === slug);
}

export function getAllSlugs() {
  return posts.map((post) => ({
    slug: post.slug,
  }));
}
