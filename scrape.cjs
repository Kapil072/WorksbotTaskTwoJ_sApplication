const fs = require('fs');
const path = require('path');
const https = require('https');

const url = 'https://hotellia.framer.website/';
const imgDir = path.join(__dirname, 'public', 'images');

if (!fs.existsSync(imgDir)) {
  fs.mkdirSync(imgDir, { recursive: true });
}

function downloadImage(url, filepath) {
  return new Promise((resolve, reject) => {
    if (fs.existsSync(filepath)) {
      resolve();
      return;
    }
    const req = https.get(url, (res) => {
      if (res.statusCode === 200) {
        res.pipe(fs.createWriteStream(filepath))
           .on('error', reject)
           .once('close', () => resolve(filepath));
      } else {
        res.resume();
        reject(new Error(`Request Failed With a Status Code: ${res.statusCode}`));
      }
    });
    req.on('error', reject);
  });
}

https.get(url, (res) => {
  let data = '';
  res.on('data', (chunk) => {
    data += chunk;
  });
  res.on('end', async () => {
    // Match URLs ending in image extensions from framerusercontent.com
    const regex = /https:\/\/framerusercontent\.com\/images\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp|gif)/g;
    const matches = data.match(regex);
    if (matches) {
      const uniqueUrls = [...new Set(matches)];
      console.log(`Found ${uniqueUrls.length} images to download.`);
      let i = 1;
      for (const imgUrl of uniqueUrls) {
        const ext = path.extname(imgUrl) || '.jpg';
        const filename = `image${i}${ext}`;
        const filepath = path.join(imgDir, filename);
        console.log(`Downloading ${imgUrl} to ${filename}...`);
        try {
          await downloadImage(imgUrl, filepath);
          console.log(`Downloaded ${filename}`);
          i++;
        } catch (e) {
          console.error(`Failed to download ${imgUrl}:`, e);
        }
      }
      console.log('All images downloaded successfully.');
    } else {
      console.log('No image URLs found.');
    }
  });
}).on('error', (e) => {
  console.error(e);
});
