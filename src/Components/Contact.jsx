
import { useState } from 'react'

const contactInfo = [
  { label: "Email", value: "ajovita470@gmail.com", href: "mailto:ajovita470@gmail.com" },
  { label: "Phone", value: "+91 9482978832", href: "tel:+919482978832" },
  { label: "Location", value: "Bengaluru, Karnataka" },
]

const Contact = () => {
  const [result, setResult] = useState("")
  const [loading, setLoading] = useState(false)

  const handleSubmit = async (e) => {
    e.preventDefault()
    setLoading(true)
    setResult("")

    const formData = new FormData(e.target)

    formData.append(
      "access_key",
      import.meta.env.VITE_WEB3FORMS_ACCESS_KEY
    )

    try {
      const response = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        body: formData
      })

      const data = await response.json()

      if (data.success) {
        setResult("Message sent successfully!")
        e.target.reset()
      } else {
        setResult("Something went wrong. Please try again.")
      }
    } catch (error) {
      setResult("Unable to send message. Please try again.")
    } finally {
      setLoading(false)
    }
  }

  return (
    <section id="contact" className="min-h-screen px-6 py-24 md:px-10">
      <div className="mx-auto max-w-3xl text-center">

        <h2 className="font-serif text-4xl">
          Get In <span className="italic text-orange-500">Touch</span>
        </h2>

        <p className="mt-4 text-white/70">
          I am seeking opportunities as a Software Developer.
          Feel free to contact me for internships, full-time roles,
          freelance work or collaboration on exciting projects.
        </p>

        {/* Contact Information */}
        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
          <h3 className="mb-4 text-xl font-semibold">
            Contact Information
          </h3>

          {contactInfo.map(({ label, value, href }) => (
            <div
              key={label}
              className="flex items-center justify-between border-t border-white/10 py-4 first:border-t-0"
            >
              <h4 className="text-white/60">{label}:</h4>
              {href ? (
                <a href={href} className="transition hover:text-orange-400">
                  {value}
                </a>
              ) : (
                <p>{value}</p>
              )}
            </div>
          ))}
        </div>

        {/* Contact Form */}
        <form
          onSubmit={handleSubmit}
          className="mt-8 space-y-5 rounded-2xl border border-white/10 bg-white/5 p-6 text-left"
        >
          <h3 className="text-xl font-semibold">Send Me a Message</h3>

          <input
            type="text"
            name="name"
            placeholder="Your Name"
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Your Email"
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="text"
            name="subject"
            placeholder="Subject"
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-orange-500"
          />

          <textarea
            name="message"
            placeholder="Your Message"
            rows="5"
            required
            className="w-full rounded-lg border border-white/10 bg-white/5 p-3 outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            disabled={loading}
            className="w-full rounded-full bg-orange-500 px-6 py-3 font-semibold text-white transition hover:bg-orange-600 disabled:opacity-50"
          >
            {loading ? "Sending..." : "Send Message"}
          </button>

          {result && (
            <p className="text-center text-sm text-orange-400">
              {result}
            </p>
          )}
        </form>

        {/* LinkedIn */}
        <div className="mt-8 flex justify-center gap-4">
          {/* <a href="https://github.com/your-username" target="_blank" rel="noreferrer"
          className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:border-orange-500/60">
          GitHub
        </a> */}
          <a
            href="https://www.linkedin.com/in/agnes-consaca-bojaxhili-r-109b65329"
            target="_blank"
            rel="noreferrer"
            className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:border-orange-500/60"
          >
            LinkedIn
          </a>
        </div>
      </div>
    </section>
  )
}

export default Contact
