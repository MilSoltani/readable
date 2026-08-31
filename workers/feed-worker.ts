import Parser from "rss-parser";
import { database } from "@/lib/database";
import { articlesTable } from "@/lib/database/tables/articles.table";
import { feedsTable } from "@/lib/database/tables/feeds.table";
import { extractContent } from "@/lib/extract-contnet";
import { sanitize } from "@/lib/sanitizer";
import type { Feed } from "@/schemas/feeds.schema";

const parser = new Parser();

async function syncFeed(feed: Feed) {
  try {
    console.log(`Fetching: ${feed.url}`);

    const parsed = await parser.parseURL(feed.url);

    for (const item of parsed.items) {
      const guid = item.guid ?? item.link;

      if (!guid || !item.title || !item.link) continue;

      const extractedContent = await extractContent(item.link);

      await database
        .insert(articlesTable)
        .values({
          feedId: feed.id,
          guid,
          title: item.title,
          url: item.link,
          description: item.contentSnippet ?? null,
          content: item.content ? sanitize(item.content) : null,
          extractedContent: extractedContent
            ? sanitize(extractedContent)
            : null,
          author: item.creator ?? null,
          publishedAt: item.isoDate ? new Date(item.isoDate) : null,
        })
        .onConflictDoNothing({
          target: [articlesTable.feedId, articlesTable.guid],
        });
    }

    console.log(`Finished: ${feed.url}`);
  } catch (error) {
    console.error(`Failed: ${feed.url}`, error);
  }
}

async function run() {
  const allFeeds = await database.select().from(feedsTable);
  console.log(`Found ${allFeeds.length} feeds`);

  for (const feed of allFeeds) await syncFeed(feed);
}

run();
