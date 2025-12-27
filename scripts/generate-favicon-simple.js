// Alternative: Generate a simple PNG favicon using canvas
// Run with: node scripts/generate-favicon-simple.js
// Requires: npm install canvas

const { createCanvas } = require('canvas');
const fs = require('fs');
const path = require('path');

const size = 32;
const canvas = createCanvas(size, size);
const ctx = canvas.getContext('2d');

// Draw background
ctx.fillStyle = '#0f172a';
ctx.fillRect(0, 0, size, size);

// Draw gradient circle
const gradient = ctx.createLinearGradient(0, 0, size, size);
gradient.addColorStop(0, '#3b82f6');
gradient.addColorStop(1, '#9333ea');
ctx.fillStyle = gradient;
ctx.beginPath();
ctx.arc(size / 2, size / 2, size / 2 - 4, 0, 2 * Math.PI);
ctx.fill();

// Draw "P" text
ctx.fillStyle = '#ffffff';
ctx.font = 'bold 20px Arial';
ctx.textAlign = 'center';
ctx.textBaseline = 'middle';
ctx.fillText('P', size / 2, size / 2);

// Save as PNG
const buffer = canvas.toBuffer('image/png');
const outputPath = path.join(__dirname, '../public/favicon.png');
fs.writeFileSync(outputPath, buffer);

console.log('✅ favicon.png generated successfully!');

