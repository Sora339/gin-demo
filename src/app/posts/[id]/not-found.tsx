import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen p-8 bg-gray-50">
      <div className="max-w-4xl mx-auto text-center py-12">
        <h2 className="text-3xl font-bold text-gray-900 mb-4">
          記事が見つかりませんでした
        </h2>
        <p className="text-gray-600 mb-8">
          お探しの記事は存在しないか、削除された可能性があります。
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 bg-blue-600 text-white font-medium rounded-md hover:bg-blue-700"
        >
          ホームに戻る
        </Link>
      </div>
    </div>
  );
}
