"use client";

import Link from "next/link";
import { useFormState } from "react-dom";
import SubmitButton from "./submit-button";

type FormState = {
  error?: string;
};

type PostFormProps = {
  createPost: (
    prevState: FormState | null,
    formData: FormData
  ) => Promise<FormState>;
};

export default function PostForm({ createPost }: PostFormProps) {
  const [state, formAction] = useFormState(createPost, null);

  return (
    <form action={formAction} className="bg-white rounded-lg shadow-md p-6">
      {state?.error && (
        <div className="mb-4 p-4 bg-red-50 border border-red-200 rounded-md">
          <p className="text-red-800 text-sm">{state.error}</p>
        </div>
      )}

      <div className="mb-6">
        <label
          htmlFor="title"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          タイトル
        </label>
        <input
          type="text"
          id="title"
          name="title"
          required
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          placeholder="記事のタイトルを入力"
        />
      </div>

      <div className="mb-6">
        <label
          htmlFor="content"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          本文
        </label>
        <textarea
          id="content"
          name="content"
          required
          rows={12}
          className="w-full px-4 py-2 border border-gray-300 rounded-md focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-y"
          placeholder="記事の本文を入力"
        />
      </div>

      <div className="flex gap-4">
        <SubmitButton />
        <Link
          href="/"
          className="px-6 py-2 bg-gray-200 text-gray-700 font-medium rounded-md hover:bg-gray-300 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2 transition-colors"
        >
          キャンセル
        </Link>
      </div>
    </form>
  );
}
