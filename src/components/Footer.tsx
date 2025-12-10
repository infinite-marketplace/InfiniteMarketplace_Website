import logo from "@/assets/logo.webp";

const Footer = () => {
  return (
    <footer className="bg-foreground text-background py-12">
      <div className="container mx-auto px-6">
        <div className="max-w-7xl mx-auto">
          <div className="grid md:grid-cols-3 gap-8 mb-8">
            <div className="space-y-4">
              <div className="flex items-center gap-3">
                <img src={logo} alt="Infinite-Marketplace" className="h-10 w-10" />
                <span className="text-xl font-bold">Infinite-Marketplace</span>
              </div>
              <p className="text-background/80">
                Transforming businesses with intelligent IT solutions.
              </p>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Global Presence</h3>
              <div className="space-y-2 text-background/80">
                <p>🇺🇸 USA</p>
                <p>🇬🇧 UK</p>
                <p>🇵🇰 Pakistan</p>
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-lg font-bold">Quick Links</h3>
              <div className="space-y-2 text-background/80">
                <a href="#services" className="block hover:text-background transition-colors">Services</a>
                <a href="#case-studies" className="block hover:text-background transition-colors">Case Studies</a>
                <a href="#blogs" className="block hover:text-background transition-colors">Blogs</a>
                <a href="#contact" className="block hover:text-background transition-colors">Contact</a>
              </div>
            </div>
          </div>

          <div className="border-t border-background/20 pt-8 text-center text-background/80">
            <p>&copy; {new Date().getFullYear()} Infinite-Marketplace. Transforming businesses with intelligent IT solutions.</p>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
