import sharp from 'sharp';
import { promises as fs } from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function generateFavicon() {
  try {
    const inputFile = path.join(__dirname, 'public', 'logo.jpg');
    const outputDir = path.join(__dirname, 'public');
    
    // Create favicon.ico (32x32)
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(path.join(outputDir, 'favicon.ico'));
    
    // Create favicon-16x16.png
    await sharp(inputFile)
      .resize(16, 16)
      .toFile(path.join(outputDir, 'favicon-16x16.png'));
    
    // Create favicon-32x32.png
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(path.join(outputDir, 'favicon-32x32.png'));
    
    // Create apple-touch-icon.png (180x180)
    await sharp(inputFile)
      .resize(180, 180)
      .toFile(path.join(outputDir, 'apple-touch-icon.png'));
    
    console.log('Favicon files generated successfully!');
  } catch (error) {
    console.error('Error generating favicons:', error);
  }
}

generateFavicon();
