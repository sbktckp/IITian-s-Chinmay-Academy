import data from "@/content/blogs.json";

export type Block =
  | { type: "p" | "h2" | "h3"; text: string }
  | { type: "ul" | "ol"; items: string[] };

export type Post = Omit<(typeof data)[number], "blocks"> & { blocks: Block[] };

/** Newest first, as on the old site. */
export const posts = data as unknown as Post[];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
