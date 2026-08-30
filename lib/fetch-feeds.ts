import Parser from "rss-parser";

export type ParsedFeed = {
  title: string | null;
  description: string | null;
  siteUrl: string | null;
  imageUrl: string | null;
};

const parser = new Parser();

export async function fetchFeed(url: string): Promise<ParsedFeed> {
  const feed = await parser.parseURL(url);

  return {
    title: feed.title ?? null,
    description: feed.description ?? null,
    siteUrl: feed.link ?? null,
    imageUrl: feed.image?.url ?? null,
  };
}
