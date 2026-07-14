export default function FeaturedProducts() {
  const products = [
    {
      name: "MacBook Pro",
      price: "₹1,79,999",
    },
    {
      name: "iPhone 17",
      price: "₹89,999",
    },
    {
      name: "Sony Headphones",
      price: "₹24,999",
    },
  ];

  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-7xl mx-auto px-8">

        <h2 className="text-4xl font-bold text-center mb-12">
          Trending Products
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {products.map((product) => (
            <div
              key={product.name}
              className="bg-gray-900 rounded-2xl p-8 border border-gray-700 hover:border-blue-500 transition"
            >
              <div className="h-56 bg-gray-800 rounded-xl mb-6"></div>

              <h3 className="text-2xl font-semibold">
                {product.name}
              </h3>

              <p className="text-blue-500 mt-3">
                {product.price}
              </p>

              <button className="mt-6 w-full bg-blue-600 py-3 rounded-xl hover:bg-blue-700">
                View Product
              </button>
            </div>
          ))}

        </div>

      </div>
    </section>
  );
}