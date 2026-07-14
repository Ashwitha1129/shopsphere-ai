export default function AISearch() {
  return (
    <section className="bg-black text-white py-20">
      <div className="max-w-5xl mx-auto px-8 text-center">

        <h2 className="text-4xl font-bold">
          AI Shopping Copilot
        </h2>

        <p className="text-gray-400 mt-4 mb-10">
          Tell us what you need and let AI find the perfect products.
        </p>

        <div className="flex items-center bg-gray-900 rounded-2xl border border-gray-700 overflow-hidden">

          <input
            type="text"
            placeholder="Example: I need a gaming laptop under ₹80,000..."
            className="flex-1 bg-transparent px-6 py-5 outline-none"
          />

          <button className="bg-blue-600 px-8 py-5 hover:bg-blue-700">
            Ask AI
          </button>

        </div>

      </div>
    </section>
  );
}