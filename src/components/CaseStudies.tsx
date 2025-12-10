import { useState } from "react";
import { Card } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import Autoplay from "embla-carousel-autoplay";
import { Brain, Code, BarChart3, ExternalLink } from "lucide-react";

import dialogixImg from "@/assets/projects/dialogix.png";
import coffeeImg from "@/assets/projects/coffee-dashboard.png";
import resumeImg from "@/assets/projects/resume-matching.png";
import sentimentImg from "@/assets/projects/sentiment-analysis.png";
import facialImg from "@/assets/projects/facial-recognition.png";
import accidentImg from "@/assets/projects/accident-dashboard.png";
import stockImg from "@/assets/projects/stock-prediction.png";

const services = [
  { id: "all", name: "All Projects", icon: Code },
  { id: "ai-ml", name: "AI & ML", icon: Brain },
  { id: "data-science", name: "Data Science & Analytics", icon: BarChart3 },
];

const projects = [
  {
    id: 1,
    title: "Dialogix",
    description: "AI-powered data analytics chatbot that transforms complex data into actionable insights through natural language conversations.",
    category: "ai-ml",
    tags: ["AI", "Data Analytics", "Chatbot"],
    image: dialogixImg,
    results: "Smart Data Insights",
    github: "https://github.com/Tayyaba-create/Dialogix.git",
  },
  {
    id: 2,
    title: "Coffee Shop Dashboard",
    description: "Comprehensive analytics dashboard for coffee shop management, featuring sales tracking, inventory management, and customer behavior insights.",
    category: "data-science",
    tags: ["Analytics", "Dashboard", "Data Visualization"],
    image: coffeeImg,
    results: "Real-time Analytics",
    github: "https://github.com/Tayyaba-create/coffee_shop-_dashboard_excel.git",
  },
  {
    id: 3,
    title: "AI Based Resume Matching",
    description: "Intelligent resume screening system that uses AI/ML algorithms to match candidates with job requirements, improving hiring efficiency.",
    category: "ai-ml",
    tags: ["AI", "ML", "NLP", "Recruitment"],
    image: resumeImg,
    results: "90% Matching Accuracy",
    github: "https://github.com/Tayyaba-create/AI_based_resume_matching.git",
  },
  {
    id: 4,
    title: "Sentiment Analysis",
    description: "Advanced sentiment analysis tool that processes text data to extract emotions and opinions, helping businesses understand customer feedback.",
    category: "ai-ml",
    tags: ["NLP", "ML", "Text Analysis"],
    image: sentimentImg,
    results: "Multi-language Support",
    github: "https://github.com/Tayyaba-create/sentiment-analysis.git",
  },
  {
    id: 5,
    title: "Facial Recognition System",
    description: "State-of-the-art facial recognition system for secure authentication and access control, built with deep learning models.",
    category: "ai-ml",
    tags: ["Computer Vision", "Deep Learning", "Security"],
    image: facialImg,
    results: "99.2% Accuracy Rate",
    github: "https://github.com/Tayyaba-create/facial-recognition-system.git",
  },
  {
    id: 6,
    title: "Road Accident Dashboard",
    description: "Interactive data visualization dashboard analyzing road accident patterns, helping authorities identify high-risk zones and improve road safety.",
    category: "data-science",
    tags: ["Data Analytics", "Visualization", "GIS"],
    image: accidentImg,
    results: "Predictive Insights",
    github: "https://github.com/Tayyaba-create/Road-Accident-Dashboard.git",
  },
  {
    id: 7,
    title: "Stock Market Prediction",
    description: "Data-driven stock market forecasting system using AI models to predict market trends and provide actionable investment insights.",
    category: "data-science",
    tags: ["AI", "Predictive Analytics", "Finance"],
    image: stockImg,
    results: "AI-Powered Forecasting",
    github: "https://github.com/Tayyaba-create/StockMarketPredict-Data-Driven-Forecasting-Using-AI-Models.git",
  },
];

const CaseStudies = () => {
  const [selectedService, setSelectedService] = useState("all");

  const filteredProjects = selectedService === "all" 
    ? projects 
    : projects.filter(project => project.category === selectedService);

  return (
    <section id="case-studies" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        {/* Section Header */}
        <div className="text-center mb-12 animate-fade-in">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">
            Our <span className="text-primary">Success Stories</span>
          </h2>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            Explore how we've helped businesses transform their operations with innovative technology solutions
          </p>
        </div>

        {/* Service Filter Menu */}
        <div className="mb-12 animate-fade-in">
          <h3 className="text-2xl font-bold mb-6 text-center">Browse by Service</h3>
          <div className="flex flex-wrap justify-center gap-3">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Button
                  key={service.id}
                  onClick={() => setSelectedService(service.id)}
                  variant={selectedService === service.id ? "default" : "outline"}
                  className="gap-2"
                >
                  <Icon className="h-4 w-4" />
                  {service.name}
                </Button>
              );
            })}
          </div>
        </div>

        {/* Projects Carousel */}
        <div className="animate-fade-in">
          <Carousel
            opts={{
              align: "center",
              loop: true,
            }}
            plugins={[
              Autoplay({
                delay: 4000,
              }),
            ]}
            className="w-full max-w-5xl mx-auto"
          >
            <CarouselContent>
              {filteredProjects.map((project) => {
                const ServiceIcon = services.find(s => s.id === project.category)?.icon || Code;
                return (
                  <CarouselItem key={project.id}>
                    <Card className="overflow-hidden h-full border-2 border-primary/20 shadow-2xl group">
                      <div className="relative h-80 overflow-hidden">
                        <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent z-10"></div>
                        <img 
                          src={project.image} 
                          alt={project.title}
                          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                        />
                        <div className="absolute top-6 right-6 z-20">
                          <div className="bg-primary/90 backdrop-blur-sm p-3 rounded-full shadow-lg">
                            <ServiceIcon className="h-6 w-6 text-white" />
                          </div>
                        </div>
                        <div className="absolute bottom-0 left-0 right-0 p-8 z-20">
                          <div className="flex flex-wrap gap-2 mb-4">
                            {project.tags.map((tag) => (
                              <Badge key={tag} className="bg-primary/90 backdrop-blur-sm text-white border-0">
                                {tag}
                              </Badge>
                            ))}
                          </div>
                        </div>
                      </div>
                      <div className="p-8 bg-gradient-to-br from-background to-muted/30">
                        <h4 className="text-2xl font-bold mb-3 group-hover:text-primary transition-colors">
                          {project.title}
                        </h4>
                        <p className="text-muted-foreground mb-6 text-base leading-relaxed">
                          {project.description}
                        </p>
                        <div className="flex items-center justify-between pt-4 border-t border-border">
                          <span className="text-lg font-bold text-primary flex items-center gap-2">
                            <span className="w-2 h-2 bg-primary rounded-full animate-pulse"></span>
                            {project.results}
                          </span>
                          <a 
                            href={project.github} 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="flex items-center gap-2 text-muted-foreground hover:text-primary transition-colors"
                            onClick={(e) => e.stopPropagation()}
                          >
                            <span className="text-sm font-medium">View Code</span>
                            <ExternalLink className="h-5 w-5" />
                          </a>
                        </div>
                      </div>
                    </Card>
                  </CarouselItem>
                );
              })}
            </CarouselContent>
            <CarouselPrevious className="left-4 h-12 w-12 border-2 border-primary/50 hover:bg-primary hover:text-white" />
            <CarouselNext className="right-4 h-12 w-12 border-2 border-primary/50 hover:bg-primary hover:text-white" />
          </Carousel>
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
