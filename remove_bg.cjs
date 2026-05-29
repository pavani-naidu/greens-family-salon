const Jimp = require('jimp');

Jimp.read('d:/green family salon/green/src/assets/logo.png')
  .then(image => {
    image.scan(0, 0, image.bitmap.width, image.bitmap.height, function(x, y, idx) {
      // Get the RGBA values of the current pixel
      var red   = this.bitmap.data[idx + 0];
      var green = this.bitmap.data[idx + 1];
      var blue  = this.bitmap.data[idx + 2];
      
      // If the pixel is white or very light gray
      if (red > 240 && green > 240 && blue > 240) {
        // Set alpha channel to 0 (transparent)
        this.bitmap.data[idx + 3] = 0;
      }
    });
    
    // Write the new transparent image
    image.write('d:/green family salon/green/src/assets/logo.png');
    console.log('Background removed successfully.');
  })
  .catch(err => {
    console.error(err);
  });
