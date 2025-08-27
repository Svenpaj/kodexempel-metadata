// import file system module
// - used to read file names from the music folder
import fs from 'fs';
// import the musicMetadata
// npm module - used to read metadata from music files
import musicMetadata from 'music-metadata';

const files = await fs.readdirSync('Music');

console.log("1 - ", files)

for (let file of files) {
  console.log("2 - ", file)

  let metadata = await musicMetadata.parseFile('./Music/' + file);

  delete metadata.native;
  delete metadata.quality;
  delete metadata.common.disk;

  console.log(metadata);

}
