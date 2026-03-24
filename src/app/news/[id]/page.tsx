interface Props {
  params: Promise<{ id: string }>;
}

export default async function NewsDetailPage({ params }: Props) {
  const { id } = await params;
  return (
    <div>
      <h1>NewsDetailPage</h1>
      <div>News ID: {id}</div>
    </div>
  );
}
