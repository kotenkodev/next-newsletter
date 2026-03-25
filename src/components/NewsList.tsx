import { News } from "@/types/news";
import Image from "next/image";
import Link from "next/link";

export default function NewsList({ news }: Readonly<{ news: News[] }>) {
  return (
    <ul className="news-list">
      {news.map((newsItem) => (
        <li key={newsItem.id}>
          <Link href={`/news/${newsItem.slug}`}>
            <Image
              fill
              src={`/images/news/${newsItem.image}`}
              alt={newsItem.title}
            />
            <span>{newsItem.title}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
