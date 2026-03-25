import { getAllNews } from "@/lib/news";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ImagePage({ params }: Props) {
  const { slug } = await params;
  const newsItem = getAllNews().find((news) => news.slug === slug);

  if (!newsItem) {
    notFound();
  }

  return (
    <div className="full-screen-image">
      <img src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
    </div>
  );
}
