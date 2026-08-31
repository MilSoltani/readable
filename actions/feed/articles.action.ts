"use server";

import { revalidatePath } from "next/cache";
import { requireAuth } from "@/lib/auth";
import { articlesRepository } from "@/repositories/articles.repository";
import type {
  Article,
  CreateArticlePayload,
  UpdateArticlePayload,
} from "@/schemas/articles.schema";

export type ArticleActionResponse = {
  success: boolean;
  message?: string;
  article?: Article;
  articles?: Article[];
};

export async function getAllArticlesAction(): Promise<ArticleActionResponse> {
  const token = await requireAuth();

  try {
    const articles = await articlesRepository.findAllArticles({
      userId: token.sub,
    });

    return {
      success: true,
      articles,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch articles",
    };
  }
}

export async function getArticleByIdAction(
  id: string,
): Promise<ArticleActionResponse> {
  await requireAuth();

  try {
    const article = await articlesRepository.findArticleById(id);

    if (!article) {
      return {
        success: false,
        message: "Article not found",
      };
    }

    return {
      success: true,
      article,
    };
  } catch (_error) {
    return {
      success: false,
      message: "Failed to fetch article",
    };
  }
}

export async function createArticleAction(
  data: CreateArticlePayload,
): Promise<ArticleActionResponse> {
  await requireAuth();

  try {
    const article = await articlesRepository.createArticle(data);

    revalidatePath("/articles");
    revalidatePath(`/feeds/${data.feedId}`);

    return {
      success: true,
      article,
      message: "Article created successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to create article",
    };
  }
}

export async function updateArticleAction(
  id: string,
  data: UpdateArticlePayload,
): Promise<ArticleActionResponse> {
  await requireAuth();

  try {
    const article = await articlesRepository.updateArticle(id, data);

    if (!article) {
      return {
        success: false,
        message: "Article not found",
      };
    }

    revalidatePath("/articles");

    return {
      success: true,
      article,
      message: "Article updated successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to update article",
    };
  }
}

export async function deleteArticleAction(
  id: string,
): Promise<ArticleActionResponse> {
  await requireAuth();

  try {
    const article = await articlesRepository.deleteArticle(id);

    if (!article) {
      return {
        success: false,
        message: "Article not found",
      };
    }

    revalidatePath("/articles");

    return {
      success: true,
      article,
      message: "Article deleted successfully",
    };
  } catch (error) {
    return {
      success: false,
      message:
        error instanceof Error ? error.message : "Failed to delete article",
    };
  }
}
