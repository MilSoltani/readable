"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { interactionsRepository } from "@/repositories/interactions.repository";
import type {
  Interaction,
  UpdateInteractionPayload,
} from "@/schemas/interactions.schema";

export type InteractionActionResponse = {
  success: boolean;
  message?: string;
  interaction?: Interaction;
};

export async function getInteractionByArticleIdAction(
  articleId: string,
): Promise<InteractionActionResponse> {
  const token = await requireAuth();

  try {
    const interaction = await interactionsRepository.findInteractionByArticleId(
      token.sub,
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

export async function upsertInteractionAction(
  articleId: string,
  data: UpdateInteractionPayload,
): Promise<InteractionActionResponse> {
  const token = await requireAuth();

  try {
    const interaction = await interactionsRepository.upsertInteraction(
      token.sub,
      articleId,
      data,
    );

    revalidatePath("/");

    return {
      success: true,
      interaction,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update interaction",
    };
  }
}

export async function deleteInteractionAction(
  articleId: string,
): Promise<InteractionActionResponse> {
  const token = await requireAuth();

  try {
    const interaction = await interactionsRepository.deleteInteraction(
      token.sub,
      articleId,
    );

    if (!interaction) {
      return {
        success: false,
        message: "Interaction not found",
      };
    }

    revalidatePath("/");

    return {
      success: true,
      interaction,
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete interaction",
    };
  }
}
