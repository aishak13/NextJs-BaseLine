"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { topics, Topic } from "../data/topics";
import SearchBar from "../components/SearchBar";

export default function HomePage() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState<string>("all");

  const topicList = useMemo(() => topics, []);
  // filter topics and subtopics
  const filtered = topicList
    .map((t) => ({
      ...t,
      subTopics: t.subTopics.filter((s) =>
        s.title.toLowerCase().includes(search.toLowerCase())
      )
    }))
    .filter(
      (t) =>
        (t.title.toLowerCase().includes(search.toLowerCase()) ||
          t.subTopics.length > 0) &&
        (category === "all" || t.id === category)
    );

  return (
    <div className="max-w-5xl mx-auto p-8">
      <h1 className="text-3xl font-bold mb-4 text-center text-blue-600">
        📘 Next.js Study Platform
      </h1>

      <div className="flex gap-4 mb-6">
        <SearchBar value={search} onChange={(v) => setSearch(v)} />
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="p-2 border rounded-lg"
        >
          <option value="all">All categories</option>
          {topicList.map((t) => (
            <option key={t.id} value={t.id}>
              {t.title}
            </option>
          ))}
        </select>
      </div>

      <div className="space-y-8">
        {filtered.map((topic) => (
          <section
            key={topic.id}
            className="border rounded-xl shadow-md p-5 bg-white"
          >
            <h2 className="text-2xl font-semibold mb-3 text-blue-600">
              {topic.title}
            </h2>

            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              {topic.subTopics.map((sub) => (
                <li key={sub.id}>
                  <Link
                    href={`/topics/${topic.id}/${sub.id}`}
                    className="block p-3 bg-gray-100 rounded-lg hover:bg-blue-100 transition"
                  >
                    {sub.title}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}

        {filtered.length === 0 && (
          <p className="text-center text-gray-500">❌ No topics found.</p>
        )}
      </div>
    </div>
  );
}
