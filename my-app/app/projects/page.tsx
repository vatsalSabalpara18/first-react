export default function Projects() {
  const projects = [
    {
      id: 1,
      title: "E-Commerce Platform",
      description: "A full-stack e-commerce solution with modern UI, payment integration, and admin dashboard. Built with React, Node.js, and MongoDB.",
      image: "🛒",
      tech: ["React", "Node.js", "MongoDB", "Stripe", "Tailwind CSS"],
      gradient: "from-blue-500 to-cyan-500",
      link: "#",
      featured: true,
    },
    {
      id: 2,
      title: "Task Management App",
      description: "Collaborative task management application with real-time updates, drag-and-drop functionality, and team collaboration features.",
      image: "📋",
      tech: ["Next.js", "TypeScript", "Prisma", "PostgreSQL", "WebSockets"],
      gradient: "from-purple-500 to-pink-500",
      link: "#",
      featured: true,
    },
    {
      id: 3,
      title: "Social Media Dashboard",
      description: "Analytics dashboard for social media management with real-time metrics, scheduling, and engagement tracking.",
      image: "📊",
      tech: ["React", "Chart.js", "Node.js", "Express", "MongoDB"],
      gradient: "from-green-500 to-emerald-500",
      link: "#",
      featured: false,
    },
    {
      id: 4,
      title: "Weather App",
      description: "Beautiful weather application with location-based forecasts, interactive maps, and weather alerts.",
      image: "🌤️",
      tech: ["React", "OpenWeather API", "Leaflet", "CSS3"],
      gradient: "from-yellow-400 to-orange-500",
      link: "#",
      featured: false,
    },
    {
      id: 5,
      title: "Blog Platform",
      description: "Modern blogging platform with markdown support, syntax highlighting, and SEO optimization.",
      image: "✍️",
      tech: ["Next.js", "MDX", "Tailwind CSS", "Vercel"],
      gradient: "from-indigo-500 to-purple-500",
      link: "#",
      featured: false,
    },
    {
      id: 6,
      title: "Fitness Tracker",
      description: "Comprehensive fitness tracking app with workout plans, progress charts, and nutrition logging.",
      image: "💪",
      tech: ["React Native", "Firebase", "Chart.js", "Redux"],
      gradient: "from-red-500 to-pink-500",
      link: "#",
      featured: false,
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">My Projects</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">
            A collection of projects I've built, showcasing my skills and passion for creating amazing digital experiences.
          </p>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-7xl mx-auto">
          {/* Featured Projects */}
          <div className="mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
              Featured Projects
            </h2>
            <div className="grid md:grid-cols-2 gap-8">
              {projects
                .filter((p) => p.featured)
                .map((project) => (
                  <div
                    key={project.id}
                    className="group relative overflow-hidden rounded-2xl bg-white dark:bg-gray-800 shadow-xl hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-2 bg-gradient-to-r ${project.gradient}`}></div>
                    <div className="p-8">
                      <div className="text-6xl mb-4">{project.image}</div>
                      <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-6 leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.tech.map((tech, index) => (
                          <span
                            key={index}
                            className="px-3 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded-full text-sm font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <a
                        href={project.link}
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold hover:gap-2 transition-all group-hover:text-blue-700 dark:group-hover:text-blue-300"
                      >
                        View Project
                        <svg
                          className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17 8l4 4m0 0l-4 4m4-4H3"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>

          {/* All Projects */}
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-8">
              All Projects
            </h2>
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects
                .filter((p) => !p.featured)
                .map((project) => (
                  <div
                    key={project.id}
                    className="group relative overflow-hidden rounded-xl bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1"
                  >
                    <div className={`absolute top-0 left-0 right-0 h-1 bg-gradient-to-r ${project.gradient}`}></div>
                    <div className="p-6">
                      <div className="text-5xl mb-3">{project.image}</div>
                      <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-gray-600 dark:text-gray-400 mb-4 text-sm leading-relaxed">
                        {project.description}
                      </p>
                      <div className="flex flex-wrap gap-2 mb-4">
                        {project.tech.slice(0, 3).map((tech, index) => (
                          <span
                            key={index}
                            className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.tech.length > 3 && (
                          <span className="px-2 py-1 bg-gray-100 dark:bg-gray-700 text-gray-700 dark:text-gray-300 rounded text-xs font-medium">
                            +{project.tech.length - 3}
                          </span>
                        )}
                      </div>
                      <a
                        href={project.link}
                        className="inline-flex items-center text-blue-600 dark:text-blue-400 font-semibold text-sm hover:gap-2 transition-all"
                      >
                        View Details
                        <svg
                          className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform"
                          fill="none"
                          stroke="currentColor"
                          viewBox="0 0 24 24"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 5l7 7-7 7"
                          />
                        </svg>
                      </a>
                    </div>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

