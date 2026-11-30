import React from 'react'

const contactInfo = [
  { label: "Email", value: "ajovita470@gmail.com", href: "mailto:ajovita470@gmail.com" },
  { label: "Phone", value: "+91 9482978832", href: "tel:+919482978832" },
  { label: "Location", value: "Bengaluru, Karnataka" },
]

const Contact = () => {
  return (
    <section id="contact" className="min-h-screen px-6 py-24 md:px-10">
      <div className="mx-auto max-w-3xl text-center">
        <h2 className="font-serif text-4xl">
          Get In <span className="italic text-orange-500">Touch</span>
        </h2>
        <p className="mt-4 text-white/70">
          I am seeking opportunities as a Software Developer. <br />
          Feel free to contact me for internships, full-time roles, freelance
          work or collaboration on exciting projects.
        </p>

        <div className="mt-10 rounded-2xl border border-white/10 bg-white/5 p-6 text-left">
          <h3 className="mb-4 text-xl font-semibold">Contact Information</h3>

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
      </div>
      <div className="mt-8 flex justify-center gap-4">
        {/* <a href="https://github.com/your-username" target="_blank" rel="noreferrer"
          className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:border-orange-500/60">
          GitHub
        </a> */}
        <a href="https://www.linkedin.com/in/agnes-consaca-bojaxhili-r-109b65329" target="_blank" rel="noreferrer"
          className="rounded-full border border-white/10 bg-white/5 px-6 py-3 text-sm transition hover:border-orange-500/60">
          LinkedIn
        </a>
      </div>
    </section>
  )
}

export default Contact
