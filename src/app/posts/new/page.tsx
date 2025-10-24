import { createPost } from "@/app/actions/posts";
import PostForm from "./post-form";

export default function NewPostPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-3xl mx-auto">
        <div className="mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">
            新しい記事を作成
          </h1>
          <p className="text-gray-600">タイトルと本文を入力してください</p>
        </div>

        <PostForm createPost={createPost} />
      </div>
    </div>
  );
}
