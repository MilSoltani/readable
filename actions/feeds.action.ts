"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { fetchFeed } from "@/lib/fetch-feeds";
import { feedsRepository } from "@/repositories/feeds.repository";
import type { Feed, UpdateFeedPayload } from "@/schemas/feeds.schema";

export type FeedActionResponse = {
  success: boolean;
  message?: string;
  feed?: Feed;
  feeds?: Feed[];
};

export async function getAllFeedsAction(): Promise<FeedActionResponse> {
  await requireAuth();

  try {
    const feeds = await feedsRepository.findAllFeeds();

    return {
      success: true,
      feeds,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch feeds",
    };
  }
}

export async function getFeedByIdAction(
  id: string,
): Promise<FeedActionResponse> {
  await requireAuth();

  try {
    const feed = await feedsRepository.findFeedById(id);

    if (!feed) {
      return {
        success: false,
        message: "Feed not found",
      };
    }

    return {
      success: true,
      feed,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch feed",
    };
  }
}

export async function createFeedAction(
  url: string,
): Promise<FeedActionResponse> {
  const user = await requireAuth();

  try {
    const parsedFeed = await fetchFeed(url);

    const feed = await feedsRepository.createFeed({
      url,
      title: parsedFeed.title ?? "Untitled Feed",
      description: parsedFeed.description ?? "",
      siteUrl: parsedFeed.siteUrl ?? url,
      imageUrl: parsedFeed.imageUrl ?? null,
      createdBy: user.sub,
    });

    revalidatePath("/feeds");

    return {
      success: true,
      feed,
      message: "Feed created successfully",
    };
  } catch (error) {
    return {
      success: false,
      message: error instanceof Error ? error.message : "Failed to create feed",
    };
  }
}

export async function updateFeedAction(
  id: string,
  data: UpdateFeedPayload,
): Promise<FeedActionResponse> {
  await requireAuth();

  try {
    const feed = await feedsRepository.updateFeed(id, data);

    revalidatePath("/feeds");

    if (!feed) {
      return {
        success: false,
        message: "Feed not found",
      };
    }

    return {
      success: true,
      feed,
      message: "Feed updated successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error ? _error.message : "Failed to update feed",
    };
  }
}

export async function deleteFeedAction(
  id: string,
): Promise<FeedActionResponse> {
  await requireAuth();

  try {
    const feed = await feedsRepository.deleteFeed(id);

    revalidatePath("/feeds");

    if (!feed) {
      return {
        success: false,
        message: "Feed not found",
      };
    }

    return {
      success: true,
      feed,
      message: "Feed deleted successfully",
    };
  } catch (_error) {
    return {
      success: false,
      message:
        _error instanceof Error ? _error.message : "Failed to delete feed",
    };
  }
}
