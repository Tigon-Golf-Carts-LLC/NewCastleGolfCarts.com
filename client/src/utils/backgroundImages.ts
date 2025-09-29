// New Castle Golf Carts - Professional Dealership Background Images
// 19 new professional New Castle golf cart dealership images for dynamic backgrounds

import image1 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart.1_1759169058742.png";
import image2 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart._1759169058742.png";
import image3 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 2_1759169058741.png";
import image4 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 3_1759169058741.png";
import image5 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 4_1759169058741.png";
import image6 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 5_1759169058740.png";
import image7 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 6_1759169058740.png";
import image8 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 7_1759169058740.png";
import image9 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 8_1759169058739.png";
import image10 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 9_1759169058739.png";
import image11 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 10_1759169058739.png";
import image12 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 11_1759169058739.png";
import image13 from "@assets/a-photograph-captures-a-smiling-young-wo_rW9Uvgd7Rj-Uvy2vOsq-WA_7GO6bjR1TlmN2jkHmiqU2w_1759169058738.png";
import image14 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 12_1759169058738.png";
import image15 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 13_1759169058738.png";
import image16 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 14_1759169058737.png";
import image17 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 15_1759169058737.png";
import image18 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 16_1759169058737.png";
import image19 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 17_1759169058737.png";
import image20 from "@assets/New Castle Golf Carts - New Castle County Delaware Golf Carts - lsv -nev-msv-utv-ptv-atv-golf cart 18_1759169058736.png";

export const backgroundImages = [
  image1,
  image2,
  image3,
  image4,
  image5,
  image6,
  image7,
  image8,
  image9,
  image10,
  image11,
  image12,
  image13,
  image14,
  image15,
  image16,
  image17,
  image18,
  image19,
  image20,
];

// Page-specific background image assignments for consistency - using new New Castle Golf Carts images randomly
export const pageBackgrounds = {
  home: image1,           // New Castle Golf Carts showroom for homepage
  inventory: image5,      // New Castle Golf Carts dealership display
  rentals: image12,       // New Castle Golf Carts professional view
  services: image8,       // New Castle Golf Carts service area
  about: image14,         // New Castle Golf Carts welcoming interior
  contact: image17,       // New Castle Golf Carts customer service area
  showroom: image20,      // New Castle Golf Carts premium showroom
  denago: image11,        // New Castle Golf Carts for Denago vehicles
  evolution: image6,      // New Castle Golf Carts for Evolution vehicles
  vehicle: image15,       // New Castle Golf Carts individual vehicle display
  vehicleDetail: image19, // New Castle Golf Carts premium vehicle showcase
  counties: image9,       // New Castle Golf Carts for county pages
  locations: image13,     // New Castle Golf Carts for location pages
  financing: image18,     // New Castle Golf Carts for financing pages
  policies: image16,      // New Castle Golf Carts for policy pages
  eco: image10,          // New Castle Golf Carts for eco-impact pages
  rental: image3,        // New Castle Golf Carts for rental specific pages
  community: image7,     // New Castle Golf Carts for community pages
  municipality: image4,  // New Castle Golf Carts for municipality pages
  default: image2,       // New Castle Golf Carts dealership as fallback
};

// Function to get background image for a specific page
export const getPageBackground = (pageName: string): string => {
  return pageBackgrounds[pageName as keyof typeof pageBackgrounds] || pageBackgrounds.default;
};

// Function to get a random background image from all available
export const getRandomBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get random background for variety across pages
export const getRandomPageBackground = (): string => {
  const randomIndex = Math.floor(Math.random() * backgroundImages.length);
  return backgroundImages[randomIndex];
};

// Function to get hero background style with overlay for readability
export const getHeroBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(14, 46, 85, 0.75), rgba(14, 46, 85, 0.75)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};

// Function to get lighter background style for content sections
export const getLightBackgroundStyle = (pageName: string) => {
  const backgroundImage = getPageBackground(pageName);
  return {
    backgroundImage: `linear-gradient(rgba(255, 255, 255, 0.9), rgba(255, 255, 255, 0.9)), url(${backgroundImage})`,
    backgroundSize: 'cover',
    backgroundPosition: 'center',
    backgroundRepeat: 'no-repeat'
  };
};