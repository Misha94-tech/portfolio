export default function ProjectsPage() {
  const projects = [
    {
      title: "Portfolio Website",
      description: "Built with Next.js and Tailwind CSS. Responsive and clean design.",
      image: "/project1.png", // put your image in public/
    },
    {
      title: "React Todo App",
      description: "Simple Todo app using React hooks and localStorage.",
      image: "/project2.png",
    },
    {
      title: "Blog Website",
      description: "A small blog project with Markdown posts.",
      image: "/project3.png",
    },
  ];

  return (
    <div className="min-h-screen p-8 bg-gray-100">
      <h1 className="text-4xl font-bold mb-8 text-center">My Projects</h1>
      <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
        {projects.map((project, index) => (
          <div key={index} className="bg-white rounded-xl shadow p-4">
            <img src={project.image} alt={project.title} className="rounded mb-4" />
            <h2 className="text-2xl font-semibold">{project.title}</h2>
            <p className="text-gray-700">{project.description}</p>
          </div>
        ))}
      </div>
    </div>
  )
}
