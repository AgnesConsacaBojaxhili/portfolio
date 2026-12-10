const education = [
  { title: "Bachelor of Computer Applications (BCA)", place: "Bangalore University", year: "2026", score: "6.5 CGPA" },
  { title: "12th - CBSE", place: "", year: "2023", score: "74.4%" },
  { title: "10th - CBSE", place: "", year: "2021", score: "72%" },
]

const certifications = [
  "Java Programming and Aptitude Training – FUEL Organisation",
  "AI & Soft Skills Internship – Nirmaan Organisation",
  "NCC (B-Certificate)",
]

export default function Education() {
  return (
    <section id="education" className="min-h-screen px-6 py-24 md:px-10">
      <h2 className="mb-10 text-center font-serif text-4xl">
        Education & <span className="italic text-orange-500">Certifications</span>
      </h2>

      <div className="grid gap-6 md:grid-cols-2">
        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="mb-5 text-xl font-semibold">Education</h3>
          <div className="space-y-5 border-l border-orange-500/40 pl-5">
            {education.map(({ title, place, year, score }) => (
              <div key={title}>
                <h4 className="font-medium">{title}</h4>
                {place && <p className="text-sm text-white/60">{place}</p>}
                <p className="text-sm text-orange-400">{year} · {score}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-2xl border border-white/10 bg-white/5 p-6">
          <h3 className="mb-5 text-xl font-semibold">Certifications</h3>
          <ul className="space-y-4">
            {certifications.map((c) => (
              <li key={c} className="flex gap-3 text-white/70">
                <span className="text-orange-500">✦</span>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}