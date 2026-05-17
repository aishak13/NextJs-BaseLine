import Link from "next/link";
import { topics } from "@/data/topics";

type Props = {
  params: { topic: string };
};

export default async function TopicPage({ params }: Props) {
  const topic = topics.find((t) => t.id === params.topic);

  if (!topic) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-red-600">❌ Topic not found</h2>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">{topic.title}</h1>

      <div className="space-y-3">
        {topic.subTopics.map((sub) => (
          <Link key={sub.id} href={`/topics/${topic.id}/${sub.id}`}>
            <div className="p-3 border rounded bg-gray-100 hover:bg-gray-200 cursor-pointer">
              {sub.title}
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
