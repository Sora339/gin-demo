"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

const BACKEND_URL = process.env.BACKEND_URL || "http://localhost:8080";

type FormState = {
  error?: string;
};

export async function createPost(
  prevState: FormState | null,
  formData: FormData
): Promise<FormState> {
  const title = formData.get("title") as string;
  const content = formData.get("content") as string;

  if (!title || !content) {
    return {
      error: "タイトルと本文は必須です",
    };
  }

  try {
    const response = await fetch(`${BACKEND_URL}/api/posts`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ title, content }),
    });

    if (!response.ok) {
      const errorData = await response.json();
      return {
        error: errorData.error || "記事の作成に失敗しました",
      };
    }
  } catch (error) {
    console.error("Error creating post:", error);
    return {
      error: "記事の作成中にエラーが発生しました",
    };
  }

  revalidatePath("/");
  redirect("/");
}
