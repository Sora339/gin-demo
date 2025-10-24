"use client";

import { useRouter } from "next/navigation";

export default function DeleteButton(id: { id: string }) {
  const router = useRouter();

  async function deletePost(id: string): Promise<void> {
    try {
      const response = await fetch(`http://localhost:3000/api/posts/${id}`, {
        method: "DELETE",
        cache: "no-store",
      });

      if (!response.ok) {
        if (response.status === 404) {
          alert("記事が見つかりませんでした");
          return;
        }
        throw new Error("Failed to delete post");
      }

      alert("記事を削除しました");
      router.push("/");
    } catch (error) {
      console.error("Error deleting post:", error);
      alert("記事の削除に失敗しました");
    }
  }

  const handleDelete = () => {
    if (confirm("本当にこの記事を削除しますか？")) {
      void deletePost(id.id);
    }
  };

  return (
    <div>
      {" "}
      <button className="bg-amber-600" onClick={handleDelete}>
        記事を削除する
      </button>{" "}
    </div>
  );
}
