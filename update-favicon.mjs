import sharp from 'sharp';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { promises as fs } from 'fs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function generateFavicon() {
  try {
    const inputFile = join(__dirname, 'public', 'logo.jpg');
    const outputDir = join(__dirname, 'public');
    
    console.log('Starting favicon generation...');
    
    // Create favicon.ico (32x32)
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(join(outputDir, 'favicon.ico'));
    
    // Create favicon-16x16.png
    await sharp(inputFile)
      .resize(16, 16)
      .toFile(join(outputDir, 'favicon-16x16.png'));
    
    // Create favicon-32x32.png
    await sharp(inputFile)
      .resize(32, 32)
      .toFile(join(outputDir, 'favicon-32x32.png'));
    
    // Create apple-touch-icon.png (180x180)
    await sharp(inputFile)
      .resize(180, 180)
      .toFile(join(outputDir, 'apple-touch-icon.png'));
    
    console.log('Successfully generated all favicon files!');
    console.log('Files created in the public directory:');
    console.log('- favicon.ico');
    console.log('- favicon-16x16.png');
    console.log('- favicon-32x32.png');
    console.log('- apple-touch-icon.png');
    
  } catch (error) {
    console.error('Error generating favicons:', error.message);
    process.exit(1);
  }
}

generateFavicon();
