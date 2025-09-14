export default function ContactPage() {
  return (
    <div className="min-h-screen p-8 bg-gray-100 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold mb-8">Contact Me</h1>
      <form className="bg-white shadow rounded p-6 w-full max-w-md flex flex-col gap-4">
        <input
          type="text"
          placeholder="Your Name"
          className="border rounded p-2 w-full"
        />
        <input
          type="email"
          placeholder="Your Email"
          className="border rounded p-2 w-full"
        />
        <textarea
          placeholder="Your Message"
          className="border rounded p-2 w-full"
          rows="5"
        />
        <button
          type="submit"
          className="bg-blue-600 text-white p-2 rounded hover:bg-blue-700 transition"
        >
          Send Message
        </button>
      </form>
    </div>
  )
}
