import ProjectCard from "../components/ProjectCard"
import BlockchainBackground from "../components/BlockchainBackground"
import { projects } from "../data/projects.ts"

const Projects = () => {
  return (
    <>
      <section id="featured" className="w-full border-b border-border-default pt-13 pb-16 md:pb-20 md:pt-13 px-5 scroll-mt-16 min-h-[calc(100vh-64px)]">
        <BlockchainBackground />

        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(0,0,0,0.6)_0%,transparent_70%)] pointer-events-none" />
        <div className="relative z-10">
          <div className="md:max-w-225 md:mx-auto lg:max-w-300 xl:max-w-full">
            <h2 className="font-display text-text-strong text-[32px] md:text-[40px] lg:text-[44px] font-semibold mb-10  md:mb-15">Projects</h2>
            <ul className="grid grid-cols-1 items-stretch gap-8 text-left md:grid-cols-2 md:gap-10 xl:grid-cols-3">
              {projects.map((project) => (
                <li key={project.github} className="min-w-0">
                  <ProjectCard project={project} />
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  )
}

export default Projects
