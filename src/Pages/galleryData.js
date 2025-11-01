// galleryData.js
// Import all gallery images dynamically using Vite's import.meta.glob
const imageModules = import.meta.glob("../assets/gallery/IMG-*.jpg", {
  eager: true,
});

// Helper function to get image path by number
const getImagePath = (num) => {
  const paddedNum = num.toString().padStart(4, "0");
  const fileName = `IMG-20251031-WA${paddedNum}.jpg`;

  // Try different possible path formats
  const possiblePaths = [
    `../assets/gallery/${fileName}`,
    `./assets/gallery/${fileName}`,
    `assets/gallery/${fileName}`,
    fileName,
  ];

  // Search by filename in the glob result
  // Vite's import.meta.glob returns modules where the value is the imported asset URL
  for (const key in imageModules) {
    if (key.includes(fileName)) {
      const module = imageModules[key];
      // For Vite asset imports, the module itself is the URL string or module.default
      return typeof module === "string" ? module : module?.default || module;
    }
  }

  return null;
};

// Categories and aspects for variety
const categories = [
  "Flooring",
  "Wall Cladding",
  "Artwork",
  "Exterior",
  "Interior",
  "Sculpture",
];
const aspects = ["square", "portrait", "landscape"];

// Generate all 82 gallery images
export const galleryImages = [];

for (let i = 1; i <= 82; i++) {
  const imageSrc = getImagePath(i);

  // Skip if image not found
  if (!imageSrc) {
    console.warn(
      `Image not found: IMG-20251031-WA${i.toString().padStart(4, "0")}.jpg`
    );
    continue;
  }

  // Distribute categories and aspects evenly
  const categoryIndex = (i - 1) % categories.length;
  const aspectIndex = (i - 1) % aspects.length;

  let title = "";
  if (i === 1) title = "Marble Floor Design";
  else if (i === 2) title = "Stone Wall Art";
  else if (i === 3) title = "Custom Stone Mural";
  else if (i === 4) title = "Modern Stone Facade";
  else if (i === 5) title = "Luxury Bathroom";
  else if (i === 6) title = "Stone Sculpture";
  else if (i === 7) title = "Granite Countertop";
  else if (i === 8) title = "Outdoor Patio";
  else if (i === 9) title = "Stone Pathway";
  else if (i === 10) title = "Feature Wall";
  else title = `Stone Work ${i}`;

  galleryImages.push({
    id: i,
    src: imageSrc,
    title: title,
    category: categories[categoryIndex],
    aspect: aspects[aspectIndex],
  });
}
