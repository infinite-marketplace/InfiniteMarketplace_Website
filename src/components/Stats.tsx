import { Users, Briefcase, Clock, Award } from "lucide-react";

const stats = [
  { icon: Users, value: "80+", label: "Skilled Professionals" },
  { icon: Briefcase, value: "100+", label: "Completed Projects" },
  { icon: Clock, value: "3+", label: "Years of Experience" },
  { icon: Award, value: "100%", label: "Client Satisfaction" },
];

const Stats = () => {
  return (
    <section className="py-20 bg-primary text-primary-foreground">
      <div className="container mx-auto px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 max-w-6xl mx-auto">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <div
                key={index}
                className="text-center space-y-4 animate-scale-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <div className="flex justify-center">
                  <div className="w-16 h-16 rounded-full bg-white/20 flex items-center justify-center">
                    <Icon className="w-8 h-8" />
                  </div>
                </div>
                <div className="text-4xl md:text-5xl font-bold">{stat.value}</div>
                <div className="text-lg opacity-90">{stat.label}</div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Stats;
