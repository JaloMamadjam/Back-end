/* 
1. Use the inquirer npm package to get user input.
2. Use the qr-image npm package to turn the user entered URL into a QR code image.
3. Create a txt file to save the user input using the native fs node module.
*/
import fs from 'fs';
import qr from 'qr-image';
import input from '@inquirer/input';

const answer = await input({ message: 'Enter the url ' });

fs.writeFile('URL.txt', answer, err => {
  if (err) {
    console.error(err);
  } else {
    // file written successfully
  }
});

qr.image(answer, {type:'png'}).pipe(fs.createWriteStream('qr_img.png'));