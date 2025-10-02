import team1 from "@/assets/team1.jpg";
import team2 from "@/assets/team2.jpg";
import team3 from "@/assets/team3.jpg";

const Team = () => {
  const teamImages = [
    { src: team1, title: "CABSSA Executives", description: "Leading with dedication and vision" },
    { src: team2, title: "Department Heads", description: "Technical, Documentation, Logistics, Media & Finance" },
    { src: team3, title: "Department Heads", description: "Registration, Campus Relations, Design & Graphics" },
  ];

  return (
    <section id="team" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            TEAM
          </h2>
          <p className="text-xl text-muted-foreground">
            Meet the passionate individuals behind CABSSA
          </p>
        </div>

        {/* Team Images */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {teamImages.map((image, index) => (
            <div
              key={index}
              className="group relative overflow-hidden rounded-2xl aspect-[3/4] animate-scaleIn"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <img
                src={image.src}
                alt={image.title}
                className="w-full h-full object-contain bg-black transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                <div className="absolute bottom-0 left-0 right-0 p-6 text-white transform translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <h3 className="text-2xl font-bold mb-2">{image.title}</h3>
                  <p className="text-sm">{image.description}</p>
                </div>
              </div>
              <div className="absolute inset-0 ring-2 ring-transparent group-hover:ring-primary transition-all duration-300 rounded-2xl" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Team;
