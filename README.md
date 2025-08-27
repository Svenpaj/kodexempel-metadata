# People from JSON: Metadata Extraction Example

This project demonstrates how to extract metadata from a pdf using JavaScript and the [pdf-parse](https://www.npmjs.com/package/pdf-parse) library.

## Files

- `extract.js`: The main script that extracts and prints metadata from an image file.
- `Kursplan.pdf`: Example pdf file containing metadata.
- `package.json`: Project configuration and dependencies.

## How it works

1. The script imports the `music-metadata` library, which can read metadata from pdf files.
2. It uses `musicMetadata.parseFile()` to extract metadata from files in the `Music`-folder.
3. The extracted metadata is printed to the console.

## Usage

1. **Install dependencies:**
   ```bash
   npm install
   ```
2. **Run the script:**
   ```bash
   node extract.js
   ```