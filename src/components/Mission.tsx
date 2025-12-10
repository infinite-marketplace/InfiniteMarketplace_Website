import { Target, Eye, Heart } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const Mission = () => {
  const values = [
    { title: "Quality First", description: "We commit to delivering excellence in every project." },
    { title: "Innovation at the Core", description: "We embrace emerging technologies to create modern, competitive solutions." },
    { title: "Client Success", description: "Your growth is our top priority." },
    { title: "Transparency", description: "Clear communication, honest timelines, and full accountability." },
  ];

  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-16">
            {/* Mission */}
            <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg animate-fade-in">
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Target className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Our Mission</h3>
                <p className="text-muted-foreground leading-relaxed">
                  At Infinite-Marketplace, our mission is to empower businesses through intelligent, scalable, and future-ready technology solutions. 
                  We combine AI, automation, data intelligence, and modern development practices to ensure our clients stay ahead of the competition.
                </p>
              </CardContent>
            </Card>

            {/* Vision */}
            <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg animate-fade-in" style={{ animationDelay: '100ms' }}>
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Eye className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Our Vision</h3>
                <p className="text-muted-foreground leading-relaxed">
                  To become a global leader in AI-powered digital transformation, helping companies innovate faster and operate smarter.
                </p>
              </CardContent>
            </Card>

            {/* Values */}
            <Card className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg animate-fade-in" style={{ animationDelay: '200ms' }}>
              <CardContent className="p-8 space-y-4">
                <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center">
                  <Heart className="w-7 h-7 text-primary" />
                </div>
                <h3 className="text-2xl font-bold">Our Values</h3>
                <ul className="space-y-3">
                  {values.map((value, index) => (
                    <li key={index} className="text-muted-foreground">
                      <span className="font-semibold text-foreground">{value.title}</span> – {value.description}
                    </li>
                  ))}
                </ul>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Mission;
