// Simple script to generate favicon.png from SVG
// Run with: node scripts/generate-favicon.js
// Requires: npm install sharp

const sharp = require('sharp');
const fs = require('fs');
const path = require('path');

const svgPath = path.join(__dirname, '../public/favicon.svg');
const pngPath = path.join(__dirname, '../public/favicon.png');

// Create a simple PNG favicon programmatically
async function generateFavicon() {
  try {
    // Read SVG and convert to PNG
    await sharp(svgPath)
      .resize(32, 32)
      .png()
      .toFile(pngPath);
    
    console.log('✅ favicon.png generated successfully!');
  } catch (error) {
    console.error('Error generating favicon:', error.message);
    console.log('\n💡 Alternative: You can manually convert favicon.svg to favicon.png using an online tool like:');
    console.log('   https://convertio.co/svg-png/');
  }
}

generateFavicon();

