export default function RootLoading() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-x-0 top-0 z-50 h-0.5 overflow-hidden bg-transparent"
    >
      <div className="h-full w-1/2 animate-pulse bg-[#fde01c]" />
    </div>
  );
}
