import React from 'react'
import { projectsDatabase } from '../database/projectsDatabase'

const Projects = () => {
  // console.log(projectsDatabase)
  return (
    <section id="projects" className="min-h-screen px-6 py-24 md:px-10">
      <h2 className="mb-10 text-center font-serif text-4xl">
        My <span className="italic text-orange-500">Projects</span>
      </h2>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {projectsDatabase.map(({ id, title, technologies, description, image, github, demo }) => (
          <div key={id} className="overflow-hidden rounded-2xl border border-white/10 bg-white/5 transition hover:border-orange-500/60">
            {image && <img src={image} alt={title} className="h-44 w-full object-cover" />}

            <div className="p-6">
              <h3 className="text-xl font-semibold">{title}</h3>

              <div className="mt-3 flex flex-wrap gap-2">
                {technologies.map((tech) => (
                  <span key={tech} className="rounded-full bg-orange-500/20 px-3 py-1 text-xs text-orange-400">
                    {tech}
                  </span>
                ))}
              </div>

              <p className="mt-4 text-sm text-white/70">{description}</p>

              <div className="mt-5 flex gap-3">
                {github && (
                  <a href={github} target="_blank" rel="noreferrer"
                    className="rounded-full border border-white/10 px-4 py-2 text-xs transition hover:bg-white/10">
                    GitHub
                  </a>
                )}
                {demo && (
                  <a href={demo} target="_blank" rel="noreferrer"
                    className="rounded-full bg-orange-500 px-4 py-2 text-xs font-semibold text-black transition hover:bg-orange-400">
                    Live Demo
                  </a>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects
