import * as Jimp from 'jimp';

async function removeBackground() {
  try {
    const image = await Jimp.read('d:/green family salon/green/src/assets/logo.png');
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      const red = this.bitmap.data[idx + 0];
      const green = this.bitmap.data[idx + 1];
      const blue = this.bitmap.data[idx + 2];
      
      // If the pixel is white or very light gray
      if (red > 240 && green > 240 && blue > 240) {
        this.bitmap.data[idx + 3] = 0; // Transparent
      }
    });
    
    await image.writeAsync('d:/green family salon/green/src/assets/logo.png');
    console.log('Background removed successfully.');
  } catch (error) {
    console.error('Error:', error);
  }
}

removeBackground();
