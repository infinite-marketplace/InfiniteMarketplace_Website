import { Brain, Database, Sparkles, Code, Palette, TrendingUp } from "lucide-react";
import { Card, CardContent } from "./ui/card";

const services = [
  {
    icon: Brain,
    title: "AI & ML Development",
    description: "Unlock the power of artificial intelligence to reduce costs, automate workflows, and enhance decision-making. Our AI/ML team builds smart, scalable, and industry-ready models using advanced algorithms, neural networks, and predictive analytics.",
    keywords: "AI development services, machine learning solutions, automation with AI",
    color: "from-blue-500 to-cyan-500",
  },
  {
    icon: Database,
    title: "Data Science & Analytics",
    description: "Turn raw, unstructured data into actionable insights. We help businesses leverage statistical modeling, dashboards, forecasting, and big data processing to make accurate, data-driven decisions.",
    keywords: "data analytics services, business intelligence, data science company",
    color: "from-purple-500 to-pink-500",
  },
  {
    icon: Sparkles,
    title: "Generative AI Solutions",
    description: "Boost creativity and productivity with cutting-edge GenAI tools including chatbots, content automation, workflow assistants, and synthetic data generation.",
    keywords: "generative AI company, AI content automation, custom AI chatbot development",
    color: "from-violet-500 to-purple-500",
  },
  {
    icon: Code,
    title: "Web & Mobile App Development",
    description: "Build high-performance websites, mobile apps, SaaS dashboards, and custom digital platforms tailored to your business. We specialize in responsive web design, cross-platform mobile apps, custom CRM/ERP/SaaS systems, and API integration.",
    keywords: "web development company, mobile app developers, custom software development",
    color: "from-orange-500 to-red-500",
  },
  {
    icon: Palette,
    title: "UI & UX Design",
    description: "Deliver exceptional user experiences with clean, modern, and intuitive UI/UX designs. We craft interfaces that prioritize usability, accessibility, and brand identity.",
    keywords: "UI UX design agency, product design services",
    color: "from-amber-500 to-orange-500",
  },
  {
    icon: TrendingUp,
    title: "Digital Marketing Solutions",
    description: "Accelerate your online growth with SEO (Technical + On-Page + Off-Page), Social Media Management, Paid Advertising (Google & Meta Ads), and Branding & Content Strategy. Our strategies help attract high-quality leads and increase conversions.",
    keywords: "digital marketing agency, SEO services, social media marketing",
    color: "from-green-500 to-teal-500",
  },
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-muted/30">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Our Services</h2>
          <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
            Comprehensive technology solutions tailored to your business needs
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <Card
                key={index}
                className="group relative overflow-hidden bg-gradient-to-br from-primary/10 to-primary/5 border-primary/20 hover:border-primary/40 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 animate-fade-in"
                style={{ animationDelay: `${index * 100}ms` }}
              >
                <CardContent className="p-8 space-y-4">
                  <div className={`w-16 h-16 rounded-2xl bg-gradient-to-br ${service.color} flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300`}>
                    <Icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-foreground group-hover:text-primary transition-colors">
                    {service.title}
                  </h3>
                  <p className="text-muted-foreground leading-relaxed">
                    {service.description}
                  </p>
                </CardContent>
                <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </Card>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default Services;
