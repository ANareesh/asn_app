export default function Banner() {
  // Replace with your real image URL
  const url = "https://images.unsplash.com/photo-1542838132-92c53300491e?q=80&w=1200";
  return (
    <div className="w-full overflow-hidden rounded-2xl shadow mb-4">
      <img src={url} alt="Fresh Vegetables" className="w-full h-32 object-cover" />
    </div>
  );
}
