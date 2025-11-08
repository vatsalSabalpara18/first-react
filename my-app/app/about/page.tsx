export default function About() {
  const skills = [
    { category: "Frontend", items: ["React", "Next.js", "TypeScript", "Tailwind CSS", "HTML5", "CSS3"] },
    { category: "Backend", items: ["Node.js", "Express", "Python", "REST APIs", "GraphQL"] },
    { category: "Database", items: ["MongoDB", "PostgreSQL", "MySQL", "Firebase"] },
    { category: "Tools", items: ["Git", "Docker", "AWS", "Vercel", "Figma"] },
  ];

  const experience = [
    {
      year: "2022 - Present",
      role: "Senior Full-Stack Developer",
      company: "Tech Innovations Inc.",
      description: "Leading development of scalable web applications, mentoring junior developers, and implementing best practices.",
    },
    {
      year: "2020 - 2022",
      role: "Full-Stack Developer",
      company: "Digital Solutions Co.",
      description: "Developed and maintained multiple client projects, collaborated with cross-functional teams, and delivered high-quality software.",
    },
    {
      year: "2018 - 2020",
      role: "Frontend Developer",
      company: "StartupHub",
      description: "Built responsive user interfaces, optimized performance, and contributed to product design decisions.",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-900 dark:to-gray-800">
      {/* Header Section */}
      <section className="py-20 bg-gradient-to-r from-blue-600 via-purple-600 to-pink-600 text-white">
        <div className="container mx-auto px-4 text-center">
          <h1 className="text-5xl md:text-6xl font-bold mb-4">About Me</h1>
          <p className="text-xl md:text-2xl text-blue-100 max-w-2xl mx-auto">
            Get to know more about my journey, skills, and passion for technology.
          </p>
        </div>
      </section>

      {/* Story Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <div className="bg-white dark:bg-gray-800 rounded-2xl shadow-xl p-8 md:p-12">
            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-6">
              My Story
            </h2>
            <div className="space-y-4 text-lg text-gray-700 dark:text-gray-300 leading-relaxed">
              <p>
                Hello! I'm Vatsal Sabalpara, a passionate software developer with a love for
                creating elegant solutions to complex problems. My journey in technology began
                with curiosity and has evolved into a career dedicated to building meaningful
                digital experiences.
              </p>
              <p>
                I specialize in full-stack development, with expertise in modern web technologies
                like React, Next.js, and Node.js. I enjoy working on projects that challenge me
                and allow me to learn something new every day.
              </p>
              <p>
                When I'm not coding, you can find me exploring new technologies, contributing to
                open-source projects, sharing knowledge with the developer community, or enjoying
                a good cup of coffee while reading tech blogs.
              </p>
              <p>
                I believe in writing clean, maintainable code and following best practices to
                create applications that are not only functional but also scalable and user-friendly.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Skills Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Skills & Expertise
          </h2>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {skills.map((skillGroup, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow"
              >
                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-4">
                  {skillGroup.category}
                </h3>
                <div className="space-y-2">
                  {skillGroup.items.map((skill, skillIndex) => (
                    <div
                      key={skillIndex}
                      className="px-3 py-2 bg-gradient-to-r from-blue-50 to-purple-50 dark:from-gray-700 dark:to-gray-600 rounded-lg text-gray-800 dark:text-gray-200 font-medium text-sm"
                    >
                      {skill}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            Professional Experience
          </h2>
          <div className="space-y-8">
            {experience.map((exp, index) => (
              <div
                key={index}
                className="relative pl-8 pb-8 border-l-2 border-blue-500 dark:border-blue-400"
              >
                <div className="absolute -left-2 top-0 w-4 h-4 bg-blue-500 dark:bg-blue-400 rounded-full"></div>
                <div className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-6 hover:shadow-xl transition-shadow">
                  <div className="flex flex-col md:flex-row md:items-center md:justify-between mb-3">
                    <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                      {exp.role}
                    </h3>
                    <span className="text-blue-600 dark:text-blue-400 font-semibold mt-1 md:mt-0">
                      {exp.year}
                    </span>
                  </div>
                  <p className="text-xl text-gray-600 dark:text-gray-400 mb-3">
                    {exp.company}
                  </p>
                  <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                    {exp.description}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Values Section */}
      <section className="container mx-auto px-4 py-16">
        <div className="max-w-6xl mx-auto">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white mb-12 text-center">
            What I Value
          </h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                icon: "💡",
                title: "Innovation",
                description: "Always exploring new technologies and approaches to solve problems creatively.",
              },
              {
                icon: "🤝",
                title: "Collaboration",
                description: "Believing in the power of teamwork and open communication to achieve great results.",
              },
              {
                icon: "📚",
                title: "Continuous Learning",
                description: "Committed to staying updated with the latest trends and best practices in technology.",
              },
            ].map((value, index) => (
              <div
                key={index}
                className="bg-white dark:bg-gray-800 rounded-xl shadow-lg p-8 text-center hover:shadow-xl transition-shadow"
              >
                <div className="text-5xl mb-4">{value.icon}</div>
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-3">
                  {value.title}
                </h3>
                <p className="text-gray-600 dark:text-gray-400 leading-relaxed">
                  {value.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

