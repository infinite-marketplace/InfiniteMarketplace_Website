import { CheckCircle2, Globe, Users, Award } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const features = [
  {
    icon: CheckCircle2,
    title: "Strong Project Management",
    description: "Agile workflows, real-time updates, and timely delivery.",
  },
  {
    icon: Globe,
    title: "International Standards",
    description: "We follow global quality benchmarks in AI, software development, and design.",
  },
  {
    icon: Users,
    title: "Client-Centric Approach",
    description: "We tailor every solution to your business, industry, and goals.",
  },
  {
    icon: Award,
    title: "Proven Track Record",
    description: "100+ completed projects across industries including healthcare, e-commerce, fintech, real estate, logistics, and more.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Why Choose Infinite-Marketplace?</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We combine expertise, innovation, and dedication to deliver exceptional results
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <Card
                key={index}
                className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg hover:-translate-y-1 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                    <Icon className="w-7 h-7 text-primary" />
                  </div>
                  <h3 className="text-2xl font-bold">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;
