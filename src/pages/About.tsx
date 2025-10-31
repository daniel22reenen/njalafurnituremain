import Header from '@/components/Header';
import Footer from '@/components/Footer';

const About = () => {
  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        <div className="bg-muted py-20">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-5xl font-bold mb-6">About Njala Furniture</h1>
            <p className="text-xl text-muted-foreground max-w-3xl mx-auto">
              Celebrating modern design, quality, and contemporary living
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 py-20">
          <div className="max-w-4xl mx-auto space-y-12">
            <section>
              <h2 className="text-3xl font-bold mb-6">Our Story</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Founded over 15 years ago, Njala Furniture began with a simple mission: 
                  to bring sleek, modern home decor to contemporary living spaces. 
                  What started as a small design studio has grown into a thriving business 
                  specializing in beautiful, functional furniture.
                </p>
                <p>
                  Every piece of furniture we create is designed with modern aesthetics and 
                  practicality in mind. From stylish shelves and stands to elegant tables and 
                  desk organizers, we create pieces that enhance your space while meeting the 
                  needs of contemporary living.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6">Our Design Philosophy</h2>
              <div className="space-y-4 text-lg text-muted-foreground">
                <p>
                  Each piece of furniture is carefully designed to blend form and function. 
                  Our designers focus on clean lines, modern aesthetics, and practical solutions 
                  for contemporary homes. Every item is crafted to be both beautiful and useful.
                </p>
                <p>
                  We specialize in a wide range of home decor including shelves, stands, tables, 
                  desk organizers, plant stands, and gardening decor. Our materials are chosen for 
                  their quality and durability, ensuring your furniture looks great for years to come.
                </p>
              </div>
            </section>

            <section>
              <h2 className="text-3xl font-bold mb-6">Our Commitment</h2>
              <div className="grid md:grid-cols-2 gap-6">
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">Sustainability</h3>
                  <p className="text-muted-foreground">
                    We prioritize sustainable materials and responsible sourcing to minimize 
                    our environmental impact.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">Quality</h3>
                  <p className="text-muted-foreground">
                    Every piece undergoes rigorous quality checks to ensure it meets our 
                    high standards of design and durability.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">Innovation</h3>
                  <p className="text-muted-foreground">
                    We continuously explore new designs and materials to bring you the latest 
                    in modern home decor trends.
                  </p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <h3 className="text-xl font-semibold mb-3">Versatility</h3>
                  <p className="text-muted-foreground">
                    From shelves and stands to desk organizers and plant displays, we offer 
                    versatile solutions for every room.
                  </p>
                </div>
              </div>
            </section>

            <section className="bg-muted p-8 rounded-lg">
              <h2 className="text-3xl font-bold mb-4">Why Choose Us?</h2>
              <ul className="space-y-3 text-lg text-muted-foreground">
                <li className="flex items-start">
                  <span className="text-primary mr-3">✓</span>
                  <span>Sleek modern designs for contemporary spaces</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3">✓</span>
                  <span>Wide range including shelves, stands, tables, and organizers</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3">✓</span>
                  <span>Quality materials built for lasting durability</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3">✓</span>
                  <span>Functional pieces that enhance your living space</span>
                </li>
                <li className="flex items-start">
                  <span className="text-primary mr-3">✓</span>
                  <span>Perfect for homes, offices, and gardens</span>
                </li>
              </ul>
            </section>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
};

export default About;
