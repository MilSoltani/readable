import { eq } from "drizzle-orm";
import { database } from "@/lib/database";
import { feedsTable } from "@/lib/database/tables/feeds.table";
import type { CreateFeedPayload, Feed } from "@/schemas/feeds.schema";

export const feedsRepository = {
  findAllFeeds: async (): Promise<Feed[]> => {
    return database.select().from(feedsTable);
  },

  findFeedById: async (id: string): Promise<Feed | null> => {
    const [feed] = await database
      .select()
      .from(feedsTable)
      .where(eq(feedsTable.id, id))
      .limit(1);

    return feed;
  },

  findFeedByUrl: async (url: string): Promise<Feed | null> => {
    const [feed] = await database
      .select()
      .from(feedsTable)
      .where(eq(feedsTable.url, url))
      .limit(1);

    return feed;
  },

  createFeed: async (data: CreateFeedPayload): Promise<Feed> => {
    const existingFeed = await feedsRepository.findFeedByUrl(data.url);

    if (existingFeed) {
      throw new Error("Feed already exists");
    }

    const [feed] = await database
      .insert(feedsTable)
      .values({
        url: data.url,
        title: data.title,
        description: data.description,
        siteUrl: data.siteUrl,
        imageUrl: data.imageUrl,
        createdBy: data.createdBy,
      })
      .returning();

    return feed;
  },

  updateFeed: async (
    id: string,
    data: Partial<
      Pick<Feed, "url" | "title" | "description" | "siteUrl" | "imageUrl">
    >,
  ): Promise<Feed | null> => {
    const [feed] = await database
      .update(feedsTable)
      .set(data)
      .where(eq(feedsTable.id, id))
      .returning();

    return feed;
  },

  deleteFeed: async (id: string): Promise<Feed | null> => {
    const [feed] = await database
      .delete(feedsTable)
      .where(eq(feedsTable.id, id))
      .returning();

    return feed;
  },
};
