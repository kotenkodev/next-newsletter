import NewsList from "@/components/NewsList";
import { getNewsForYear } from "@/lib/news";

interface Props {
  params: Promise<{ year: string }>;
}

export default async function FilteredNewsPage({ params }: Props) {
  const { year } = await params;
  const news = getNewsForYear(year);

  return <NewsList news={news} />;
}
