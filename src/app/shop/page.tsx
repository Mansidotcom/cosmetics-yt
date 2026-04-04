export default function Shop() {
  return (
    <main className="p-6 space-y-10">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold">Shop Products 🛍️</h1>
        <p className="text-gray-600 mt-2">
          Explore our latest beauty & skincare collection ✨
        </p>
      </section>

      {/* Search + Filter */}
      <section className="flex flex-col md:flex-row gap-4 md:items-center md:justify-between">

        <input
          type="text"
          placeholder="Search products..."
          className="border p-2 rounded w-full md:w-1/3"
        />

        <div className="flex gap-3">
          <button className="border px-3 py-1 rounded hover:bg-pink-100">All</button>
          <button className="border px-3 py-1 rounded hover:bg-pink-100">Makeup</button>
          <button className="border px-3 py-1 rounded hover:bg-pink-100">Skincare</button>
        </div>

      </section>

      {/* Product Grid */}
      <section className="grid grid-cols-2 md:grid-cols-4 gap-6">

        {/* Product 1 */}
        <div className="border rounded p-4 hover:shadow-lg relative">
          <span className="absolute top-2 left-2 bg-red-500 text-white text-xs px-2 py-1 rounded">
            20% OFF
          </span>
          <img src="/p3.jpg" className="w-full h-40 object-cover rounded" />
          <h2 className="font-semibold mt-2">Matte Lipstick</h2>
          <p className="text-gray-500 text-sm">⭐⭐⭐⭐☆</p>
          <p className="text-pink-500 font-bold">₹499</p>
          <button className="mt-2 w-full bg-pink-500 text-white py-1 rounded hover:bg-pink-600">
            Add to Cart
          </button>
        </div>

        {/* Product 2 */}
        <div className="border rounded p-4 hover:shadow-lg">
          <img src="/n5.jpg" className="w-full h-40 object-cover rounded" />
          <h2 className="font-semibold mt-2">Face Serum</h2>
          <p className="text-gray-500 text-sm">⭐⭐⭐⭐⭐</p>
          <p className="text-pink-500 font-bold">₹899</p>
          <button className="mt-2 w-full bg-pink-500 text-white py-1 rounded hover:bg-pink-600">
            Add to Cart
          </button>
        </div>

        {/* Product 3 */}
        <div className="border rounded p-4 hover:shadow-lg">
          <img src="/s1.jpg" className="w-full h-40 object-cover rounded" />
          <h2 className="font-semibold mt-2">Foundation</h2>
          <p className="text-gray-500 text-sm">⭐⭐⭐⭐☆</p>
          <p className="text-pink-500 font-bold">₹699</p>
          <button className="mt-2 w-full bg-pink-500 text-white py-1 rounded hover:bg-pink-600">
            Add to Cart
          </button>
        </div>

        {/* Product 4 */}
        <div className="border rounded p-4 hover:shadow-lg">
          <img src="/n1.jpg" className="w-full h-40 object-cover rounded" />
          <h2 className="font-semibold mt-2">Face Cream</h2>
          <p className="text-gray-500 text-sm">⭐⭐⭐⭐☆</p>
          <p className="text-pink-500 font-bold">₹799</p>
          <button className="mt-2 w-full bg-pink-500 text-white py-1 rounded hover:bg-pink-600">
            Add to Cart
          </button>
        </div>

      </section>

    </main>
  );
}