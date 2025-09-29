import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Star, Wrench, Percent, Leaf, CheckCircle, MapPin, Phone, Mail } from "lucide-react";
import SEOHead from "@/components/SEOHead";
import locationsData from "@/data/locations.json";
import { getHeroBackgroundStyle } from "@/utils/backgroundImages";

export default function NewCastleCountyPage() {
  // Filter locations to only show those with existing routes
  const existingRoutes = [
    'arden', 'ardencroft', 'ardentown', 'bellefonte', 'clayton', 
    'delaware-city', 'elsmere', 'middletown', 'new-castle', 'newark', 
    'newport', 'odessa', 'smyrna', 'townsend', 'wilmington'
  ];
  
  const availableMunicipalities = locationsData.municipalities.filter(
    location => existingRoutes.includes(location.slug)
  );
  
  const availableCommunities = locationsData.communities.filter(
    location => existingRoutes.includes(location.slug)
  );
  
  const availableUnincorporated = locationsData.unincorporated.filter(
    location => existingRoutes.includes(location.slug)
  );

  return (
    <div className="min-h-screen">
      {/* SEO and Schema Markup */}
      <SEOHead 
        title="Golf Carts for Sale and Rent in New Castle County, Delaware | New Castle Golf Carts"
        description="Explore golf carts for sale, rentals, and service in New Castle County, Delaware. Serving Wilmington, Newark, Middletown, and surrounding towns and communities."
        keywords="golf carts New Castle County Delaware, golf cart sales Wilmington, golf cart rentals Newark, electric golf carts Middletown, street legal golf carts Delaware"
        canonicalUrl="https://newcastlegolfcarts.com/new-castle-county-delaware"
        ogType="website"
      />

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-theme-primary via-blue-800 to-theme-primary text-white py-20 px-4 bg-cover bg-center bg-no-repeat" style={getHeroBackgroundStyle("county")}>
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-5xl font-bold mb-6 leading-tight" data-testid="heading-main">
                Golf Carts for Sale and Rent in New Castle County, Delaware
              </h1>
              <p className="text-xl mb-8 text-gray-100">
                New Castle Golf Carts proudly serves all municipalities, communities, and unincorporated areas throughout New Castle County. 
                From Wilmington and Newark to Middletown and beyond, we provide premium electric golf carts, expert service, and flexible rentals.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Link href="/inventory">
                  <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white w-full sm:w-auto" data-testid="button-inventory">
                    View Inventory
                  </Button>
                </Link>
                <a href="tel:1-844-844-6638">
                  <Button size="lg" variant="outline" className="text-gray-900 bg-white border-white hover:bg-gray-100 hover:text-gray-900 w-full sm:w-auto" data-testid="button-call">
                    Call Now 1-844-844-6638
                  </Button>
                </a>
              </div>
            </div>
            <div className="relative">
              <img 
                src="/attached_assets/D6-XT6-4wd-color-PORTIMAO-BLUE_1753135231312.png" 
                alt="Electric Golf Cart in New Castle County, Delaware" 
                className="w-full h-auto max-w-lg mx-auto"
                data-testid="img-hero-golf-cart"
              />
            </div>
          </div>
        </div>
      </section>

      {/* County Overview Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4 text-gray-900" data-testid="heading-overview">
            New Castle County Golf Cart Services
          </h2>
          <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
            New Castle County is Delaware's most populous county, home to over 570,000 residents across diverse communities. 
            We serve every corner of the county with comprehensive golf cart solutions.
          </p>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="bg-theme-primary w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Star className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900" data-testid="heading-sales">Premium Sales</h3>
              <p className="text-gray-600">
                Top-quality golf carts from leading brands including Evolution and Denago, delivered throughout New Castle County.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Wrench className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900" data-testid="heading-service">Expert Service</h3>
              <p className="text-gray-600">
                Professional maintenance, repairs, and customization services for all golf cart brands and models.
              </p>
            </div>
            
            <div className="text-center">
              <div className="bg-theme-orange w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                <Percent className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-gray-900" data-testid="heading-rentals">Flexible Rentals</h3>
              <p className="text-gray-600">
                Short-term and long-term golf cart rentals available for events, vacations, and temporary transportation needs.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Locations Grid Section */}
      <section className="py-16 px-4 bg-white">
        <div className="max-w-7xl mx-auto">
          <h2 className="text-4xl font-bold mb-4 text-gray-900 text-center" data-testid="heading-locations">
            Golf Cart Services Across New Castle County
          </h2>
          <p className="text-xl text-gray-600 mb-12 text-center">
            Professional golf cart sales, service, and rentals delivered to every community in New Castle County
          </p>

          {/* Municipalities */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900" data-testid="heading-municipalities">
              Incorporated Municipalities
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3">
              {availableMunicipalities.map((location) => (
                <Link 
                  key={location.slug} 
                  href={`/${location.slug}-golf-carts`} 
                  className="bg-blue-50 hover:bg-blue-100 p-3 rounded-lg transition-colors"
                  data-testid={`link-municipality-${location.slug}`}
                >
                  <div className="text-sm font-semibold text-blue-700">
                    {location.name}
                  </div>
                  <div className="text-xs text-blue-600">
                    {location.type}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Communities */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900" data-testid="heading-communities">
              Communities & Neighborhoods
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {availableCommunities.map((location) => (
                <Link 
                  key={location.slug} 
                  href={`/${location.slug}-golf-carts`} 
                  className="bg-green-50 hover:bg-green-100 p-3 rounded-lg transition-colors"
                  data-testid={`link-community-${location.slug}`}
                >
                  <div className="text-sm font-semibold text-green-700">
                    {location.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>

          {/* Unincorporated Areas */}
          <div className="mb-12">
            <h3 className="text-2xl font-bold mb-6 text-gray-900" data-testid="heading-unincorporated">
              Unincorporated Areas
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-3">
              {availableUnincorporated.map((location) => (
                <Link 
                  key={location.slug} 
                  href={`/${location.slug}-golf-carts`} 
                  className="bg-orange-50 hover:bg-orange-100 p-3 rounded-lg transition-colors"
                  data-testid={`link-unincorporated-${location.slug}`}
                >
                  <div className="text-sm font-semibold text-orange-700">
                    {location.name}
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Service Coverage Section */}
      <section className="py-16 px-4 bg-gray-50">
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold mb-6 text-gray-900" data-testid="heading-coverage">
                Complete New Castle County Coverage
              </h2>
              <p className="text-lg text-gray-600 mb-8">
                From the bustling city of Wilmington to the growing community of Middletown, from established neighborhoods 
                like Hockessin to rural areas like Red Lion, we serve every corner of New Castle County with the same 
                commitment to quality and service excellence.
              </p>
              
              <div className="grid grid-cols-1 gap-4 mb-8">
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">All 15 incorporated municipalities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Census-designated places and communities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Unincorporated areas and rural communities</span>
                </div>
                <div className="flex items-center gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600" />
                  <span className="text-gray-700">Delivery and service to your location</span>
                </div>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-lg overflow-hidden shadow-lg">
                <iframe 
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d196707.52!2d-75.6661!3d39.5827!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x89c703e3f850d7f1%3A0xbf5e1d5da5e5e8e8!2sNew%20Castle%20County%2C%20DE%2C%20USA!5e0!3m2!1sen!2sus!4v1753472406041!5m2!1sen!2sus" 
                  className="w-full h-64 md:h-80 lg:h-96"
                  style={{border: 0}} 
                  allowFullScreen={true} 
                  loading="lazy" 
                  referrerPolicy="no-referrer-when-downgrade"
                  title="New Castle County, DE Map"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Contact CTA Section */}
      <section className="py-16 px-4 bg-theme-primary text-white">
        <div className="max-w-7xl mx-auto text-center">
          <h2 className="text-4xl font-bold mb-4" data-testid="heading-contact">
            Ready to Get Your Golf Cart?
          </h2>
          <p className="text-xl mb-12">
            Call today for golf cart sales, rentals, and service throughout New Castle County
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12">
            <div className="bg-white/10 p-6 rounded-lg">
              <Phone className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold mb-2" data-testid="heading-phone">Call Us</h3>
              <a href="tel:1-844-844-6638" className="text-lg font-bold hover:underline" data-testid="link-phone">
                1-844-844-6638
              </a>
            </div>
            
            <div className="bg-white/10 p-6 rounded-lg">
              <Mail className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold mb-2" data-testid="heading-email">Email Us</h3>
              <a href="mailto:info@newcastlegolfcarts.com" className="hover:underline" data-testid="link-email">
                info@newcastlegolfcarts.com
              </a>
            </div>

            <div className="bg-white/10 p-6 rounded-lg">
              <MapPin className="w-8 h-8 text-theme-orange mx-auto mb-3" />
              <h3 className="font-semibold mb-2" data-testid="heading-service-area">Service Area</h3>
              <p>All of New Castle County, Delaware</p>
            </div>
          </div>

          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Link href="/inventory">
              <Button size="lg" className="bg-theme-orange hover:bg-orange-600 text-white w-full sm:w-auto" data-testid="button-view-inventory">
                View Our Inventory
              </Button>
            </Link>
            <Link href="/contact">
              <Button size="lg" variant="outline" className="text-white border-white hover:bg-white hover:text-theme-primary w-full sm:w-auto" data-testid="button-contact-us">
                Contact Us
              </Button>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}