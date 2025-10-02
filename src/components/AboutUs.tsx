import { useState } from "react";
import { ChevronDown, Users, Target, Eye, Award } from "lucide-react";
import { Card } from "@/components/ui/card";

const AboutUs = () => {
  const [activeSection, setActiveSection] = useState<string | null>(null);

  const teamMembers = [
    { role: "President", name: "Parth Gote" },
    { role: "Vice President", name: "Avani Khot" },
    { role: "Secretary", name: "Anushka Lapse" },
    { role: "Joint Secretary", name: "Satwik Mahite" },
    { role: "Treasurer", name: "Aseem Gulbarga" },
    { role: "Joint Treasurer", name: "Sugar Oswal" },
    { role: "Registration Head", name: "Renu Bhosle" },
    { role: "Registration Head", name: "Pratiksha Kamble" },
    { role: "Design & Graphics Head", name: "Vipul Kudalkar" },
    { role: "Design & Graphics Head", name: "Sarthak Bhandari" },
    { role: "Technical Head", name: "Jay Wani" },
    { role: "Documentation Head", name: "Arya Rashid" },
    { role: "Logistics Head", name: "Atharva Sawarde" },
    { role: "Media Head", name: "Darshana Mane" },
    { role: "Finance & Sponsorship Head", name: "Zaid Pharas" },
  ];

  const sections = [
    {
      id: "we-are",
      title: "We Are",
      icon: Users,
      content: "We are a group of students from Computer Science and Business Systems, working on the betterment of students and the overall department. Being part of CABSSA will not only help you grow but also add great value to your journey ahead.",
    },
    {
      id: "mission",
      title: "Our Mission",
      icon: Target,
      content: "CABSSA enhances the university experience through year-round events focused on skill development, career exploration, community building, and advocacy for members.",
    },
    {
      id: "vision",
      title: "Our Vision",
      icon: Eye,
      content: "CABSSA aims to become a strategic partner for the university, enhancing student engagement and fostering a thriving campus culture. The organization's long-term goal is to establish its events as valuable pipelines for leadership and professional development.",
    },
    {
      id: "achievements",
      title: "Journey & Achievements",
      icon: Award,
      content: "CABSSA started its annual college events in 2023, quickly becoming a hub for student engagement, skill development, and leadership opportunities. Each year, the team has grown stronger, with initiatives designed to empower students and create a thriving campus culture.",
      highlight: "2023 – 2025 Annual College Event Champions",
    },
  ];

  return (
    <section id="about" className="py-20 px-6">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-4 inline-flex items-center gap-4">
            ABOUT US
            <ChevronDown className="w-10 h-10 animate-bounce" />
          </h2>
        </div>

        {/* Interactive Buttons */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
          {sections.map((section, index) => (
            <Card
              key={section.id}
              className="p-6 bg-card border-border hover:border-primary transition-all duration-300 cursor-pointer group"
              onClick={() => setActiveSection(activeSection === section.id ? null : section.id)}
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div className="flex items-center gap-4 mb-4">
                <section.icon className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
                <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                  {section.title}
                </h3>
              </div>
              
              {activeSection === section.id && (
                <div className="animate-slideUp space-y-4">
                  {section.highlight && (
                    <p className="text-lg font-semibold gradient-text">{section.highlight}</p>
                  )}
                  <p className="text-muted-foreground leading-relaxed">{section.content}</p>
                </div>
              )}
            </Card>
          ))}
        </div>

        {/* Team Members Section */}
        <Card className="p-8 bg-card border-border">
          <button
            onClick={() => setActiveSection(activeSection === "team" ? null : "team")}
            className="w-full flex items-center justify-between group"
          >
            <div className="flex items-center gap-4">
              <Users className="w-8 h-8 text-primary group-hover:scale-110 transition-transform" />
              <h3 className="text-2xl font-bold group-hover:text-primary transition-colors">
                Team Members
              </h3>
            </div>
            <ChevronDown className={`w-6 h-6 transition-transform ${activeSection === "team" ? "rotate-180" : ""}`} />
          </button>

          {activeSection === "team" && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 animate-slideUp">
              {teamMembers.map((member, index) => (
                <div
                  key={index}
                  className="p-4 bg-muted rounded-lg hover:bg-gradient-to-r hover:from-primary/10 hover:to-secondary/10 transition-all duration-300 hover:scale-105"
                  style={{ animationDelay: `${index * 0.05}s` }}
                >
                  <p className="font-semibold text-primary">{member.role}</p>
                  <p className="text-foreground">{member.name}</p>
                </div>
              ))}
            </div>
          )}
        </Card>
      </div>
    </section>
  );
};

export default AboutUs;
