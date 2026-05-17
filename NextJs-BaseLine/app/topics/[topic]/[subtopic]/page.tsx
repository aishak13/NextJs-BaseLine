"use client";

import { topics } from "@/data/topics";
import CodeBlock from "@/components/CodeBlock";

type Props = { params: { topic: string; subtopic: string } };

export default function SubTopicPage({ params }: Props) {
  const topic = topics.find((t) => t.id === params.topic);
  const sub = topic?.subTopics.find((s) => s.id === params.subtopic);

  if (!sub) {
    return (
      <div className="max-w-3xl mx-auto p-6">
        <h2 className="text-red-600">❌ Subtopic not found</h2>
      </div>
    );
  }

  const DemoComponent = sub.demo;

  return (
    <div className="max-w-4xl mx-auto p-6">
      <h1 className="text-3xl font-bold mb-6 text-gray-800">{sub.title}</h1>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700"> Theory</h2>
        <div className="bg-gray-50 p-6 rounded-lg border-l-4 border-blue-500">
          <p className="text-gray-700 leading-relaxed whitespace-pre-line">{sub.theory}</p>
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700"> Code</h2>
        <CodeBlock code={sub.code} />
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700"> Live Demo</h2>
        <div className="border-2 border-dashed border-gray-300 rounded-lg p-4 bg-gray-50">
          {DemoComponent ? (
            <DemoComponent />
          ) : (
            <div className="p-4 bg-white rounded border">
              <p className="text-gray-600">{sub.result}</p>
            </div>
          )}
        </div>
      </section>

      <section className="mb-8">
        <h2 className="text-xl font-semibold mb-4 text-gray-700"> Expected Result</h2>
        <div className="bg-green-50 p-4 rounded-lg border-l-4 border-green-500">
          <p className="text-gray-700">{sub.result}</p>
        </div>
      </section>
    </div>
  );
}
