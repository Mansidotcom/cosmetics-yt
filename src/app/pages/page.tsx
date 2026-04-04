export default function Pages() {
  return (
    <main className="p-6 space-y-10">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold">About Our Store 💖</h1>
        <p className="text-gray-600 mt-2">
          We bring you the best beauty & skincare products.
        </p>
      </section>

      {/* Features */}
      <section className="grid md:grid-cols-3 gap-6">

        <div className="border p-6 rounded text-center hover:shadow">
          <h2 className="font-semibold text-lg">💎 Premium Quality</h2>
          <p className="text-gray-500 text-sm mt-2">
            High-quality trusted products for your skin.
          </p>
        </div>

        <div className="border p-6 rounded text-center hover:shadow">
          <h2 className="font-semibold text-lg">🚚 Fast Delivery</h2>
          <p className="text-gray-500 text-sm mt-2">
            Quick and safe delivery at your doorstep.
          </p>
        </div>

        <div className="border p-6 rounded text-center hover:shadow">
          <h2 className="font-semibold text-lg">📞 24/7 Support</h2>
          <p className="text-gray-500 text-sm mt-2">
            We are always here to help you.
          </p>
        </div>

      </section>

      {/* Extra Section */}
      <section className="bg-pink-100 p-6 rounded text-center">
        <h2 className="text-xl font-semibold">Our Mission ✨</h2>
        <p className="text-gray-600 mt-2">
          To make beauty accessible and affordable for everyone.
        </p>
      </section>

    </main>
  );
}