export default function Hero() {
  return (
    <section className="min-h-[90vh] bg-black text-white flex items-center">
      <div className="max-w-7xl mx-auto px-8">

        <p className="text-blue-500 text-lg font-semibold">
          AI Powered Shopping Experience
        </p>

        <h1 className="text-7xl font-extrabold mt-6 leading-tight">
          Shop Smarter <br />
          With Artificial Intelligence
        </h1>

        <p className="text-gray-400 text-xl mt-8 max-w-2xl">
          Discover products curated specifically for you using
          advanced AI recommendations, personalized shopping,
          and intelligent search.
        </p>

        <div className="flex gap-5 mt-10">

          <button className="bg-blue-600 px-8 py-4 rounded-xl text-lg hover:bg-blue-700">
            Start Shopping
          </button>

          <button className="border border-gray-700 px-8 py-4 rounded-xl text-lg hover:bg-gray-900">
            Explore AI
          </button>

        </div>

      </div>
    </section>
  );
}