import fs from 'fs/promises';
import path from 'path';
import sharp from 'sharp';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const directoryPath = path.join(__dirname, 'src', 'assets');

async function optimizeImages() {
  try {
    const files = await fs.readdir(directoryPath);
    const imageFiles = files.filter(file => /\.(jpg|jpeg|png|webp)$/i.test(file));

    if (imageFiles.length === 0) {
      console.log('No images found in src/assets.');
      return;
    }

    console.log(`Found ${imageFiles.length} images. Starting optimization...`);

    for (const file of imageFiles) {
      const filePath = path.join(directoryPath, file);
      const tempFilePath = path.join(directoryPath, `temp_${file}`);
      
      const oldStats = await fs.stat(filePath);
      const oldMb = (oldStats.size / 1024 / 1024).toFixed(2);
      
      console.log(`Processing ${file} (Original size: ${oldMb} MB)...`);
      
      // Get image metadata to check if we need to resize
      const metadata = await sharp(filePath).metadata();
      
      let transform = sharp(filePath);
      
      // Resize if wider than 1920px
      if (metadata.width > 2000) {
        transform = transform.resize({ width: 2000, withoutEnlargement: true });
      }
      
      // Optimize based on format
      if (file.toLowerCase().endsWith('.jpg') || file.toLowerCase().endsWith('.jpeg')) {
        transform = transform.jpeg({ quality: 75, progressive: true, mozjpeg: true });
      } else if (file.toLowerCase().endsWith('.png')) {
        transform = transform.png({ quality: 80, compressionLevel: 8 });
      } else if (file.toLowerCase().endsWith('.webp')) {
        transform = transform.webp({ quality: 80 });
      }

      await transform.toFile(tempFilePath);
      
      // Replace original with optimized version
      await fs.rename(tempFilePath, filePath);
      
      const newStats = await fs.stat(filePath);
      const newMb = (newStats.size / 1024 / 1024).toFixed(4);
      console.log(`✅ Optimized ${file} - New size: ${newMb} MB`);
    }
    console.log('🎉 All images optimized successfully!');
  } catch (error) {
    console.error('❌ Error optimizing images:', error);
    process.exit(1);
  }
}

optimizeImages();
