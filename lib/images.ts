import fs from "fs";
import path from "path";

/**
 * Get all images from a directory
 * This runs at build time (server-side only)
 */
export function getImagesFromDirectory(directory: string): string[] {
  try {
    const imagesDirectory = path.join(process.cwd(), "public", directory);
    
    // Check if directory exists
    if (!fs.existsSync(imagesDirectory)) {
      console.warn(`Directory not found: ${imagesDirectory}`);
      return [];
    }

    // Read all files from directory
    const files = fs.readdirSync(imagesDirectory);
    
    // Filter image files and sort by filename
    const imageExtensions = [".jpg", ".jpeg", ".png", ".webp", ".avif", ".gif"];
    const images = files
      .filter((file) => {
        const ext = path.extname(file).toLowerCase();
        return imageExtensions.includes(ext);
      })
      .sort()
      .map((file) => `/${directory}/${file}`);

    return images;
  } catch (error) {
    console.error(`Error reading images from ${directory}:`, error);
    return [];
  }
}

/**
 * Get gallery images
 */
export function getGalleryImages(): string[] {
  return getImagesFromDirectory("images/gallery");
}

/**
 * Get venue images
 */
export function getVenueImages(): string[] {
  return getImagesFromDirectory("images/venue");
}

/**
 * Get hero images
 */
export function getHeroImages(): string[] {
  return getImagesFromDirectory("images/hero");
}

/**
 * Get a single hero image (first one found)
 */
export function getHeroImage(): string {
  const heroImages = getHeroImages();
  return heroImages.length > 0 ? heroImages[0] : "/images/hero/placeholder.jpg";
}
