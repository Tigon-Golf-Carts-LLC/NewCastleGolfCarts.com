import { Link } from "wouter";
import { DELAWARE_MUNICIPALITIES_LIST } from "@/data/allDelawareMunicipalities";

export default function Footer() {
  return (
    <footer className="bg-gray-50 py-12 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="space-y-8 mb-8">
          {/* Company Description */}
          <div className="md:hidden">
            <p className="text-gray-600 text-sm leading-relaxed">
              New Castle County's premier golf cart dealership serving customers across 
              all New Castle County communities with quality carts and expert service.
            </p>
          </div>

          {/* Mobile: Navigation and Policies side by side (50% each) */}
          <div className="grid grid-cols-2 gap-4 md:hidden">
            {/* Navigation Links */}
            <div>
              <h4 className="text-gray-900 font-semibold text-sm mb-2">Navigation</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
                <li><Link href="/contact" className="text-gray-600 hover:text-gray-900 text-sm">Contact</Link></li>
                <li><Link href="/evolution" className="text-gray-600 hover:text-gray-900 text-sm">Evolution Golf Carts</Link></li>
                <li><Link href="/denago" className="text-gray-600 hover:text-gray-900 text-sm">Denago Golf Carts</Link></li>
              </ul>
            </div>

            {/* Main Policies */}
            <div>
              <h4 className="text-gray-900 font-semibold text-sm mb-2">Policies</h4>
              <ul className="space-y-2">
                <li><Link href="/policies/terms-conditions" className="text-gray-600 hover:text-gray-900 text-sm">Terms & Conditions</Link></li>
                <li><Link href="/policies/return-policy" className="text-gray-600 hover:text-gray-900 text-sm">Return Policy</Link></li>
                <li><Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link></li>
                <li><Link href="/policies/delivery-policy" className="text-gray-600 hover:text-gray-900 text-sm">Delivery Policy</Link></li>
                <li><Link href="/policies/rental-policy" className="text-gray-600 hover:text-gray-900 text-sm">Rental Policy</Link></li>
                <li><Link href="/policies/ethics-policy" className="text-gray-600 hover:text-gray-900 text-sm">Ethics Policy</Link></li>
              </ul>
            </div>
          </div>

          {/* Mobile: Contact Info */}
          <div className="md:hidden">
            <div className="space-y-2">
              <p className="text-gray-900 font-semibold text-sm">Phone: <a href="tel:1-844-844-6638" className="hover:text-blue-600">1-844-844-6638</a></p>
              <p className="text-gray-600 text-sm">Email: info@newcastlegolfcarts.com</p>
              <div className="text-gray-600 text-sm">
                <p>Mon-Fri: 9AM-5PM</p>
                <p>Sat: 9AM-5PM</p>
                <p>Sun: Closed</p>
              </div>
              <div className="mt-3">
                <h5 className="text-gray-900 font-semibold text-sm mb-2">Follow Us</h5>
                <a
                  href="https://www.facebook.com/NewCastleGolfCarts/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                  data-testid="footer-facebook-link-mobile"
                >
                  <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                  </svg>
                  Facebook
                </a>
              </div>
            </div>
          </div>

          {/* Desktop: 6 column layout for comprehensive policies */}
          <div className="hidden md:grid md:grid-cols-6 gap-6">
            {/* Company Description */}
            <div className="md:col-span-1">
              <p className="text-gray-600 text-sm leading-relaxed">
                New Castle County's premier golf cart dealership serving customers across 
                all New Castle County communities with quality carts and expert service.
              </p>
            </div>

            {/* Navigation Links */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">Navigation</h4>
              <ul className="space-y-2">
                <li><Link href="/" className="text-gray-600 hover:text-gray-900 text-sm">Home</Link></li>
                <li><Link href="/inventory" className="text-gray-600 hover:text-gray-900 text-sm">Inventory</Link></li>
                <li><Link href="/rentals" className="text-gray-600 hover:text-gray-900 text-sm">Rentals</Link></li>
                <li><Link href="/services" className="text-gray-600 hover:text-gray-900 text-sm">Services</Link></li>
                <li><a href="https://tigongolfcarts.com/apply-for-financing/" target="_blank" rel="noopener noreferrer" className="text-gray-600 hover:text-gray-900 text-sm">Financing</a></li>
                <li><Link href="/about" className="text-gray-600 hover:text-gray-900 text-sm">About</Link></li>
                <li><Link href="/contact" className="text-gray-600 hover:text-gray-900 text-sm">Contact</Link></li>
                <li><Link href="/evolution" className="text-gray-600 hover:text-gray-900 text-sm">Evolution</Link></li>
                <li><Link href="/denago" className="text-gray-600 hover:text-gray-900 text-sm">Denago</Link></li>
              </ul>
            </div>

            {/* Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="/policies/terms-conditions" className="text-gray-600 hover:text-gray-900 text-sm">Terms & Conditions</Link></li>
                <li><Link href="/policies/return-policy" className="text-gray-600 hover:text-gray-900 text-sm">Return Policy</Link></li>
                <li><Link href="/privacy" className="text-gray-600 hover:text-gray-900 text-sm">Privacy Policy</Link></li>
              </ul>
            </div>

            {/* Service Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">SERVICE POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="/policies/delivery-policy" className="text-gray-600 hover:text-gray-900 text-sm">Delivery Policy</Link></li>
                <li><Link href="/policies/rental-policy" className="text-gray-600 hover:text-gray-900 text-sm">Rental Policy</Link></li>
                <li><Link href="/policies/storage-policy" className="text-gray-600 hover:text-gray-900 text-sm">Storage Policy</Link></li>
              </ul>
            </div>

            {/* Content Policies */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">CONTENT POLICIES</h4>
              <ul className="space-y-2">
                <li><Link href="/policies/publishing-policy" className="text-gray-600 hover:text-gray-900 text-sm">Publishing Policy</Link></li>
                <li><Link href="/policies/feedback-policy" className="text-gray-600 hover:text-gray-900 text-sm">Feedback Policy</Link></li>
                <li><Link href="/policies/corrections-policy" className="text-gray-600 hover:text-gray-900 text-sm">Corrections Policy</Link></li>
              </ul>
            </div>

            {/* Work Policies & Contact */}
            <div className="md:col-span-1">
              <h4 className="text-gray-900 font-semibold text-sm mb-3">WORK POLICIES</h4>
              <ul className="space-y-2 mb-4">
                <li><Link href="/policies/diversity-policy" className="text-gray-600 hover:text-gray-900 text-sm">Diversity Policy</Link></li>
                <li><Link href="/policies/ethics-policy" className="text-gray-600 hover:text-gray-900 text-sm">Ethics Policy</Link></li>
                <li><Link href="/policies/staffing-report" className="text-gray-600 hover:text-gray-900 text-sm">Staffing Report</Link></li>
              </ul>
              <div className="space-y-2">
                <p className="text-gray-900 font-semibold text-sm">Phone: <a href="tel:1-844-844-6638" className="hover:text-blue-600">1-844-844-6638</a></p>
                <p className="text-gray-600 text-sm">Email: info@newcastlegolfcarts.com</p>
                <div className="text-gray-600 text-sm">
                  <p>Mon-Fri: 9AM-5PM</p>
                  <p>Sat: 9AM-5PM</p>
                  <p>Sun: Closed</p>
                </div>
                <div className="mt-3">
                  <h5 className="text-gray-900 font-semibold text-sm mb-2">Follow Us</h5>
                  <a
                    href="https://www.facebook.com/NewCastleGolfCarts/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center text-blue-600 hover:text-blue-700 text-sm"
                    data-testid="footer-facebook-link"
                  >
                    <svg className="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
                    </svg>
                    Facebook
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Towns Served - New Castle County */}
        <div className="border-t border-gray-200 pt-8 mb-8">
          <h3 className="text-lg font-semibold text-gray-900 mb-6 text-center">
            Delaware Locations We Serve
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 text-center">
            {DELAWARE_MUNICIPALITIES_LIST.map((municipality, index) => (
              <Link 
                key={`${municipality.slug}-${index}`}
                href={municipality.url} 
                className="text-gray-600 text-sm hover:text-blue-600 transition-colors"
              >
                {municipality.name} Golf Carts
              </Link>
            ))}
          </div>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-gray-200 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
            <div className="text-gray-600 text-sm">
              © 2025 New Castle Golf Carts. All rights reserved. | 
              <Link href="/privacy-policy" className="hover:text-gray-900 ml-1">Privacy Policy</Link> | 
              <Link href="/terms-of-service" className="hover:text-gray-900 ml-1">Terms of Service</Link>
            </div>
            <div className="text-gray-600 text-sm">
              New Castle Golf Carts - Serving New Castle County, Delaware with premium golf carts and exceptional service.
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}