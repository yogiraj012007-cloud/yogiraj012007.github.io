import { Lightbulb, Presentation, MessageSquare, Trophy } from "lucide-react";
import { Card } from "@/components/ui/card";

const Events = () => {
  const rounds = [
    {
      number: 1,
      title: "The Pitch",
      icon: Lightbulb,
      description: "Present your innovative idea in a compelling pitch that showcases creativity and strategic thinking.",
      animation: "animate-slideInLeft",
    },
    {
      number: 2,
      title: "The Presentation",
      icon: Presentation,
      description: "Deliver a comprehensive presentation demonstrating your solution's implementation and impact.",
      animation: "animate-slideInRight",
    },
    {
      number: 3,
      title: "The Debate",
      icon: MessageSquare,
      description: "Defend your strategy and engage in intellectual discourse with competitors and judges.",
      animation: "animate-scaleIn",
    },
  ];

  return (
    <section id="events" className="py-20 px-6 bg-gradient-to-b from-transparent via-primary/5 to-transparent">
      <div className="container mx-auto max-w-6xl">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-5xl md:text-6xl font-bold gradient-text mb-6">
            EVENTS & ACTIVITIES
          </h2>
          <div className="max-w-3xl mx-auto">
            <h3 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
              Tech Negotia
            </h3>
            <p className="text-xl text-secondary font-semibold mb-4">
              The Innovation & Strategy Gauntlet
            </p>
            <p className="text-muted-foreground">
              A three-round competition that challenges participants to showcase innovation, strategic thinking, and persuasive communication.
            </p>
          </div>
        </div>

        {/* Rounds */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
          {rounds.map((round, index) => (
            <Card
              key={round.number}
              className={`p-8 bg-card border-border hover:border-primary transition-all duration-500 group ${round.animation}`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              <div className="text-center space-y-4">
                <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gradient-to-r from-primary to-secondary mb-4 group-hover:scale-110 transition-transform">
                  <round.icon className="w-8 h-8 text-white" />
                </div>
                <div className="text-4xl font-bold gradient-text">
                  Round {round.number}
                </div>
                <h4 className="text-2xl font-bold text-foreground">
                  {round.title}
                </h4>
                <p className="text-muted-foreground">
                  {round.description}
                </p>
              </div>
            </Card>
          ))}
        </div>

        {/* Winner Highlight */}
        <Card className="p-8 bg-gradient-to-r from-primary/10 to-secondary/10 border-primary/50">
          <div className="flex items-center justify-center gap-4">
            <Trophy className="w-12 h-12 text-primary animate-pulse" />
            <div className="text-center">
              <h4 className="text-2xl md:text-3xl font-bold gradient-text mb-2">
                Championship Recognition
              </h4>
              <p className="text-muted-foreground">
                Winners receive recognition, prizes, and opportunities for leadership and professional development
              </p>
            </div>
            <Trophy className="w-12 h-12 text-secondary animate-pulse" />
          </div>
        </Card>
      </div>
    </section>
  );
};

export default Events;
