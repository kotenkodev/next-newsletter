import { getNewsItem } from "@/lib/news";
import Image from "next/image";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function ImagePage({ params }: Props) {
  const { slug } = await params;
  const newsItem = getNewsItem(slug);

  if (!newsItem) {
    notFound();
  }

  return (
    <div className="full-screen-image">
      <Image fill src={`/images/news/${newsItem.image}`} alt={newsItem.title} />
    </div>
  );
}
