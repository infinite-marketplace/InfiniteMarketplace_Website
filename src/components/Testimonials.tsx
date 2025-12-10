import { Card, CardContent } from "./ui/card";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ted Stevenson",
    comment: "Their AI expertise transformed our project. Always on time with outstanding results.",
  },
  {
    name: "Sarah Wilson",
    comment: "Efficient services that improved workflow and reduced costs.",
  },
  {
    name: "Celia Tse",
    comment: "Amazing communication and excellent understanding of our needs.",
  },
  {
    name: "Cristoforo",
    comment: "Professional, friendly, and delivered exactly what we required.",
  },
  {
    name: "Arik Keller",
    comment: "Their marketing strategy increased our online visibility significantly.",
  },
  {
    name: "Aysha Hayder",
    comment: "Delivered high-quality results ahead of schedule.",
  },
];

const Testimonials = () => {
  return (
    <section className="py-20 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Trusted By Clients Worldwide</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            We've completed 100+ successful projects and built long-term partnerships with clients across the globe.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {testimonials.map((testimonial, index) => (
            <Card
              key={index}
              className="border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-lg animate-fade-in"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <CardContent className="p-6 space-y-4">
                <div className="flex gap-1">
                  {[...Array(5)].map((_, i) => (
                    <Star key={i} className="w-5 h-5 fill-primary text-primary" />
                  ))}
                </div>
                <p className="text-muted-foreground italic">"{testimonial.comment}"</p>
                <p className="font-semibold text-foreground">– {testimonial.name}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;
