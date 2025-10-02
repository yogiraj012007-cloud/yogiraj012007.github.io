import { Instagram, Linkedin } from "lucide-react";

const Connect = () => {
  const socials = [
    { name: "Instagram", icon: Instagram, href: "https://www.instagram.com/cabssa_kitcoek/", color: "hover:text-pink-500" },
    { name: "LinkedIn", icon: Linkedin, href: "https://www.linkedin.com/company/computer-science-business-systems-student-association/", color: "hover:text-blue-500" },
  ];

  return (
    <section id="connect" className="py-20 px-6">
      <div className="container mx-auto max-w-4xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4">
            CONNECT WITH US
          </h2>
          <p className="text-xl text-muted-foreground">
            Join our community and stay updated
          </p>
        </div>

        {/* Social Icons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-xl mx-auto">
          {socials.map((social, index) => (
            <a
              key={social.name}
              href={social.href}
              target="_blank"
              rel="noopener noreferrer"
              className={`group flex flex-col items-center gap-4 p-8 bg-card rounded-2xl border border-border hover:border-primary transition-all duration-300 hover:scale-110 animate-scaleIn ${social.color}`}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <social.icon className="w-12 h-12 transition-all duration-300 group-hover:scale-125" />
              <span className="text-sm font-semibold">{social.name}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Connect;
