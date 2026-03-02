const fs = require('fs');
const zlib = require('zlib');
const { pipeline } = require('stream/promises');

// 1. Readable stream
fs.createReadStream('./big.txt').on('data', (chunk) => console.log('Chunk received:', chunk));

// 2. Readable - Writable to copy
fs.createReadStream('./source.txt').pipe(fs.createWriteStream('./dest.txt'));

// 3. Pipeline 
async function compressFile() {
    await pipeline(fs.createReadStream('./data.txt'), zlib.createGzip(), fs.createWriteStream('./data.txt.gz'));
}
compressFile();