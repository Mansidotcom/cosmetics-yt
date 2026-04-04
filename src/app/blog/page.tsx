export default function Blog() {
  return (
    <main className="p-6 m-5 space-y-10">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold">Beauty Blog 📝</h1>
        <p className="text-gray-600 mt-2">
          Tips, trends and secrets for glowing skin ✨
        </p>
      </section>

      {/* Blog Cards */}
      <section className="grid md:grid-cols-3 gap-6">

        {/* Blog 1 */}
        <div className="border rounded overflow-hidden hover:shadow-lg">
          <img src="/s1.jpg" className="w-full h-120 object-cover" />
          <div className="p-4">
            <h2 className="font-semibold text-lg">5 Makeup Tips 💄</h2>
            <p className="text-gray-500 text-sm mt-2">
              Learn easy tricks to enhance your beauty daily.
            </p>
            <button className="mt-3 text-pink-500 font-medium">
              Read More →
            </button>
          </div>
        </div>

        {/* Blog 2 */}
        <div className="border rounded overflow-hidden hover:shadow-lg">
          <img src="/s2.jpg" className="w-full h-120 object-cover" />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Skincare Routine 🌿</h2>
            <p className="text-gray-500 text-sm mt-2">
              Follow this daily routine for glowing skin.
            </p>
            <button className="mt-3 text-pink-500 font-medium">
              Read More →
            </button>
          </div>
        </div>

        {/* Blog 3 */}
        <div className="border rounded overflow-hidden hover:shadow-lg">
          <img src="/s3.jpg" className="w-full h-120 object-cover" />
          <div className="p-4">
            <h2 className="font-semibold text-lg">Top Products 2026 🔥</h2>
            <p className="text-gray-500 text-sm mt-2">
              Discover trending beauty products this year.
            </p>
            <button className="mt-3 text-pink-500 font-medium">
              Read More →
            </button>
          </div>
        </div>

      </section>

    </main>
  );
}