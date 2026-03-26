import ModalBackdrop from "@/components/ModalBackdrop";
import { getNewsItem } from "@/lib/news";
import Image from "next/image";
import { notFound } from "next/navigation";

interface Props {
  params: Promise<{ slug: string }>;
}

export default async function InterceptedImagePage({ params }: Props) {
  const { slug } = await params;
  const newsItem = typeof slug === "string" ? getNewsItem(slug) : null;

  if (!newsItem) {
    notFound();
  }

  return (
    <>
      <ModalBackdrop />
      <dialog className="modal" open>
        <div className="fullscreen-image">
          <Image
            src={`/images/news/${newsItem.image}`}
            alt={newsItem.title}
            width={900}
            height={600}
            style={{ objectFit: "contain", borderRadius: "10px" }}
          />
        </div>
      </dialog>
    </>
  );
}
