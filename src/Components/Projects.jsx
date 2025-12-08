
const Projects = () =>{
    const projectlist = [
        {
            projectId: "1",
            title: "Todo App",
            description: "React + Redux todo app with user/admin roles"
        },
        {
            projectId: "2",
            title: "Portfolio Website",
            description: "My personal portfolio built with React & Tailwind"   
        }
    ];
    
    return(
        <>
              <section id="projects" className="p-10">
              <h2 className="text-3xl font-semibold mb-4">Projects</h2>

            <div className="grid md:grid-cols-2 gap-6">
                {projectlist.map((p) => (
                <div className="p-5 shadow rounded-xl bg-white" key={p.title}>
                    <h3 className="text-xl font-bold">{p.title}</h3>
                    <p className="text-gray-600">{p.description}</p>
                </div>
                ))}
            </div>
            </section>
        </>
    );
}
export default Projects
