const Jimp = require('jimp');

async function processImage() {
  try {
    const image = await Jimp.read('d:/green family salon/green/src/assets/logo.png');
    
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      
      // Target white/light gray pixels and make them transparent
      if (red > 235 && green > 235 && blue > 235) {
        this.bitmap.data[idx + 3] = 0; // alpha 0 = transparent
      }
    });

    await image.writeAsync('d:/green family salon/green/src/assets/logo.png');
    console.log('Successfully made white background transparent');
  } catch (err) {
    console.error('Error processing image:', err);
  }
}

processImage();
