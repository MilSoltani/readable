"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { interactionsRepository } from "@/repositories/interactions.repository";
import type {
  CreateInteractionPayload,
  Interaction,
} from "@/schemas/interactions.schema";

export type InteractionActionResponse = {
  success: boolean;
  message?: string;
  interaction?: Interaction;
};

export async function getInteractionByArticleIdAction(
  articleId: string,
): Promise<InteractionActionResponse> {
  const user = await requireAuth();

  try {
    const interaction = await interactionsRepository.findInteractionByArticleId(
      user.sub,
      articleId,
    );

    if (!interaction) {
      return {
        success: false,
        message: "Interaction not found",
      };
    }

    return {
      success: true,
      interaction,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch interaction",
    };
  }
}

export async function createInteractionAction(
  data: CreateInteractionPayload,
): Promise<InteractionActionResponse> {
  const user = await requireAuth();

  try {
    const interaction = await interactionsRepository.createInteraction(
      user.sub,
      data,
    );

    revalidatePath("/articles");
    revalidatePath(`/articles/${data.articleId}`);

    return {
      success: true,
      interaction,
      message: "Interaction created successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create interaction",
    };
  }
}

export async function deleteInteractionAction(
  articleId: string,
): Promise<InteractionActionResponse> {
  const user = await requireAuth();

  try {
    const interaction = await interactionsRepository.deleteInteraction(
      user.sub,
      articleId,
    );

    if (!interaction) {
      return {
        success: false,
        message: "Interaction not found",
      };
    }

    revalidatePath("/articles");
    revalidatePath(`/articles/${articleId}`);

    return {
      success: true,
      interaction,
      message: "Interaction deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete interaction",
    };
  }
}
