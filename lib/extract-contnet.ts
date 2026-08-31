import { extract } from "@extractus/article-extractor";

export async function extractContent(url: string): Promise<string | null> {
  try {
    const article = await extract(url);
    return article?.content || null;
  } catch (error) {
    console.error(
      `Failed to extract content for ${url}:`,
      (error as Error).message,
    );
    return null;
  }
}
