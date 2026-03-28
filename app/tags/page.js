"use client";
import { useEffect, useState } from "react";
import Tag from "@/components/Tag";

export default function TagsPage() {
  const [tags, setTags] = useState([]);

  useEffect(() => {
    fetch("https://qevent-backend.labs.crio.do/tags")
      .then(res => res.json())
      .then(data => setTags(data));
  }, []);
  console.log(tags);
  return (
    <div className="flex flex-wrap gap-3 p-4">
      {tags.map(tag => (
        <Tag tag={tag} />
      ))}
    </div>
  );
}