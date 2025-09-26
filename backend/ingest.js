import fs from "fs";
import pdfParse from "pdf-parse";
import mammoth from "mammoth";
import { parse } from "csv-parse/sync";
import OpenAI from "openai";
import { Pinecone } from "@pinecone-database/pinecone";

// Load API keys from .env
import dotenv from "dotenv";
dotenv.config();

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
const pinecone = new Pinecone({ apiKey: process.env.PINECONE_API_KEY });

const index = pinecone.Index(process.env.PINECONE_INDEX);

async function extractText(filePath) {
  const ext = filePath.split(".").pop().toLowerCase();

  if (ext === "pdf") {
    const dataBuffer = fs.readFileSync(filePath);
    const pdf = await pdfParse(dataBuffer);
    return pdf.text;
  }

  if (ext === "docx") {
    const buffer = fs.readFileSync(filePath);
    const result = await mammoth.extractRawText({ buffer });
    return result.value;
  }

  if (ext === "csv" || ext === "xlsx") {
    const content = fs.readFileSync(filePath, "utf8");
    const records = parse(content, { columns: false });
    return records.flat().join(" ");
  }

  if (ext === "txt") {
    return fs.readFileSync(filePath, "utf8");
  }

  throw new Error("Unsupported file type: " + ext);
}

function chunkText(text, chunkSize = 500) {
  const sentences = text.match(/[^\.!\?]+[\.!\?]+/g) || [text];
  let chunks = [];
  let current = "";

  for (const sentence of sentences) {
    if ((current + sentence).length > chunkSize) {
      chunks.push(current);
      current = sentence;
    } else {
      current += " " + sentence;
    }
  }
  if (current) chunks.push(current);
  return chunks;
}

async function ingestFile(filePath) {
  console.log(`Ingesting file: ${filePath}`);
  const text = await extractText(filePath);
  const chunks = chunkText(text);

  for (const [i, chunk] of chunks.entries()) {
    const embedding = await openai.embeddings.create({
      model: "text-embedding-3-small",
      input: chunk,
    });

    await index.upsert([
      {
        id: `${filePath}-${i}`,
        values: embedding.data[0].embedding,
        metadata: { text: chunk, source: filePath },
      },
    ]);
    console.log(`Upserted chunk ${i + 1}/${chunks.length}`);
  }
  console.log("Ingestion complete.");
}

// Run: node ingest.js ./path/to/file.pdf
const filePath = process.argv[2];
if (!filePath) {
  console.error("Usage: node ingest.js <file>");
  process.exit(1);
}
ingestFile(filePath);
