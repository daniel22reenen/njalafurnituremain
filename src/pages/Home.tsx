import { Link } from 'react-router-dom';
import { Button } from '@/components/ui/button';
import ProductCard from '@/components/ProductCard';
import { products } from '@/data/products';
import heroImage from '@/assets/hero-furniture.jpg';
import Header from '@/components/Header';
import Footer from '@/components/Footer';

const Home = () => {
  const featuredProducts = products.slice(0, 3);

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      
      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative h-[600px] flex items-center justify-center overflow-hidden">
          <div 
            className="absolute inset-0 bg-cover bg-center"
            style={{ backgroundImage: `url(${heroImage})` }}
          >
            <div className="absolute inset-0 bg-gradient-to-r from-background/90 to-background/60" />
          </div>
          
          <div className="relative z-10 container mx-auto px-4 text-center">
            <h1 className="text-5xl md:text-7xl font-bold mb-6 text-foreground">
              Handcrafted Beauty
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-muted-foreground max-w-2xl mx-auto">
              Sleek modern home decor and furniture for contemporary living
            </p>
            <Link to="/shop">
              <Button size="lg" className="text-lg px-8 py-6">
                Explore Our Collection
              </Button>
            </Link>
          </div>
        </section>

        {/* Featured Products */}
        <section className="container mx-auto px-4 py-20">
          <div className="text-center mb-12">
            <h2 className="text-4xl font-bold mb-4">Featured Collection</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Each piece tells a story of skilled craftsmanship passed down through generations
            </p>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-8 mb-12">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
          
          <div className="text-center">
            <Link to="/shop">
              <Button variant="outline" size="lg">
                View All Products
              </Button>
            </Link>
          </div>
        </section>

        {/* About Preview */}
        <section className="bg-muted py-20">
          <div className="container mx-auto px-4">
            <div className="grid md:grid-cols-2 gap-12 items-center">
              <div>
                <h2 className="text-4xl font-bold mb-6">Our Craftsmanship</h2>
                <p className="text-lg text-muted-foreground mb-6">
                  Every piece of furniture is carefully designed with modern aesthetics in mind. 
                  From sleek shelves to elegant stands, desk organizers to plant displays, we create 
                  furniture that's both beautiful and functional for contemporary spaces.
                </p>
                <Link to="/about">
                  <Button variant="secondary" size="lg">
                    Learn More About Us
                  </Button>
                </Link>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-card p-6 rounded-lg">
                  <p className="text-4xl font-bold text-primary mb-2">15+</p>
                  <p className="text-sm text-muted-foreground">Years of Experience</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <p className="text-4xl font-bold text-primary mb-2">50+</p>
                  <p className="text-sm text-muted-foreground">Skilled Artisans</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <p className="text-4xl font-bold text-primary mb-2">1000+</p>
                  <p className="text-sm text-muted-foreground">Happy Customers</p>
                </div>
                <div className="bg-card p-6 rounded-lg">
                  <p className="text-4xl font-bold text-primary mb-2">100%</p>
                  <p className="text-sm text-muted-foreground">Handcrafted</p>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
};

export default Home;
