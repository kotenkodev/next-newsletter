"use client";
import { getAllNews } from "@/lib/news";
import { notFound, useParams, useRouter } from "next/navigation";

export default function InterceptedImagePage() {
  const router = useRouter();

  const { slug } = useParams();
  const newsItem = getAllNews().find((news) => news.slug === slug);

  if (!newsItem) {
    notFound();
  }

  return (
    <>
      <div className="modal-backdrop" onClick={router.back} />
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
        </div>
      </dialog>
    </>
  );
}
