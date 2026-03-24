export default function NewsDetailLayout({
  children,
  modal,
}: {
  children: React.ReactNode;
  modal: boolean;
}) {
  return (
    <div>
      {modal}
      {children}
    </div>
  );
}
