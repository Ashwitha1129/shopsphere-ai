export default function Categories() {
  const categories = [
    "💻 Electronics",
    "👕 Fashion",
    "🏠 Home & Kitchen",
    "📚 Books",
    "🎮 Gaming",
    "🏋️ Fitness",
  ];

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold mb-12 text-center">
          Shop by Category
        </h2>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-8">

          {categories.map((category) => (
            <div
              key={category}
              className="bg-gray-900 rounded-2xl p-8 text-center border border-gray-700 hover:border-blue-500 hover:scale-105 transition duration-300 cursor-pointer"
            >
              <h3 className="text-xl font-semibold">
                {category}
              </h3>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}