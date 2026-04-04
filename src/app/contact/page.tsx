export default function Contact() {
  return (
    <main className="p-6 space-y-10">

      {/* Heading */}
      <section>
        <h1 className="text-3xl font-bold">Contact Us 📞</h1>
        <p className="text-gray-600 mt-2">
          We'd love to hear from you!
        </p>
      </section>

      {/* Contact Form */}
      <section className="max-w-lg space-y-4">

        <input
          type="text"
          placeholder="Your Name"
          className="w-full border p-3 rounded"
        />

        <input
          type="email"
          placeholder="Your Email"
          className="w-full border p-3 rounded"
        />

        <textarea
          placeholder="Your Message"
          className="w-full border p-3 rounded h-32"
        />

        <button className="bg-pink-500 text-white px-5 py-2 rounded hover:bg-pink-600">
          Send Message
        </button>

      </section>

      {/* Contact Info */}
      <section className="grid md:grid-cols-3 gap-6 mt-6">

        <div className="border p-4 rounded text-center">
          <h2 className="font-semibold">📍 Address</h2>
          <p className="text-gray-500 text-sm mt-2">
            Delhi, India
          </p>
        </div>

        <div className="border p-4 rounded text-center">
          <h2 className="font-semibold">📧 Email</h2>
          <p className="text-gray-500 text-sm mt-2">
            support@beauty.com
          </p>
        </div>

        <div className="border p-4 rounded text-center">
          <h2 className="font-semibold">📞 Phone</h2>
          <p className="text-gray-500 text-sm mt-2">
            +91 98765 43210
          </p>
        </div>

      </section>

    </main>
  );
}