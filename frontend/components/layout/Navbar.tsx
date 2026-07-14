export default function Navbar() {
  return (
    <nav className="w-full bg-black border-b border-gray-800">
      <div className="max-w-7xl mx-auto flex items-center justify-between px-8 py-5">

        <h1 className="text-3xl font-bold text-white">
          ShopSphere AI
        </h1>

        <div className="flex items-center gap-8 text-white">

          <a href="#">Home</a>

          <a href="#">Products</a>

          <a href="#">Categories</a>

          <a href="#">About</a>

          <button className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700">
            Login
          </button>

        </div>

      </div>
    </nav>
  );
}