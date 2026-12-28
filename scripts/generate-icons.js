const fs = require('node:fs');
const path = require('node:path');
const sharp = require('sharp');

const root = path.resolve(__dirname, '..');
const source = path.join(root, 'Dayforge Logo.png');
const buildDir = path.join(root, 'build');
const pngPath = path.join(buildDir, 'icon.png');
const icoPath = path.join(buildDir, 'icon.ico');

fs.mkdirSync(buildDir, { recursive: true });

async function createIcons() {
  await sharp(source)
    .resize(1024, 1024, {
      fit: 'contain',
      background: { r: 0, g: 0, b: 0, alpha: 0 }
    })
    .png()
    .toFile(pngPath);

  const sizes = [256, 128, 64, 48, 32, 16];
  const images = [];
  for (const size of sizes) {
    images.push(await sharp(pngPath)
      .resize(size, size, {
        fit: 'contain',
        background: { r: 0, g: 0, b: 0, alpha: 0 }
      })
      .png({ compressionLevel: 9 })
      .toBuffer());
  }

  const header = Buffer.alloc(6);
  header.writeUInt16LE(0, 0);
  header.writeUInt16LE(1, 2);
  header.writeUInt16LE(images.length, 4);

  let offset = 6 + (16 * images.length);
  const directories = [];
  for (let index = 0; index < images.length; index += 1) {
    const directory = Buffer.alloc(16);
    const size = sizes[index];
    directory.writeUInt8(size >= 256 ? 0 : size, 0);
    directory.writeUInt8(size >= 256 ? 0 : size, 1);
    directory.writeUInt8(0, 2);
    directory.writeUInt8(0, 3);
    directory.writeUInt16LE(1, 4);
    directory.writeUInt16LE(32, 6);
    directory.writeUInt32LE(images[index].length, 8);
    directory.writeUInt32LE(offset, 12);
    directories.push(directory);
    offset += images[index].length;
  }

  fs.writeFileSync(icoPath, Buffer.concat([header, ...directories, ...images]));
}

createIcons().catch(error => {
  console.error(error);
  process.exitCode = 1;
});
