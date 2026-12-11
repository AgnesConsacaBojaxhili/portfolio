import React from 'react'
import { skillsDatabase } from '../database/skillsDatabase'

// key = exact text in your database, value = file name in public/icons
const icons = {
  "HTML5": "html5.png",
  "CSS3": "css3.png",
  "JavaScript": "javascript.png",
  "React JS": "react.png",
  "SQL": "sql.png",
  "Java (Basic)": "java.png",
  "Python (Basic)": "pyhton.png",
  "MySQL": "mysql.png",
  "Oracle SQL": "oracle.png",
  "Eclipse": "eclipse.png",
  "EditPlus": "editplus.png",
  "Anaconda- jupyter notebook and spider": "jupyternotebook.png",
}

const Skills = () => {
  return (
    <section id="skills" className="min-h-screen px-6 py-24 md:px-10">
      <h2 className="mb-10 text-center font-serif text-4xl">
        My <span className="italic text-orange-500">Skills</span>
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {skillsDatabase.map(({ id, category, technologies }) => (
          <div
            key={id}
            className="rounded-2xl border border-white/10 bg-white/5 p-6 transition hover:border-orange-500/60"
          >
            <h3 className="mb-5 text-xl font-semibold">{category}</h3>

            <div className="grid grid-cols-3 gap-4">
              {technologies.map((tech) => (
                <div
                  key={tech}
                  className="flex flex-col items-center gap-2 rounded-xl border border-transparent bg-white/5 p-4 transition hover:-translate-y-1 hover:border-orange-500/50 hover:bg-white/10 hover:shadow-[0_0_20px_rgba(249,115,22,0.25)]"
                >
                  {icons[tech] && (
                    <img
                      src={`/icons/${icons[tech]}`}
                      alt={tech}
                      className="h-9 w-9 object-contain"
                    />
                  )}
                  <span className="text-center text-xs text-white/70">{tech}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Skills