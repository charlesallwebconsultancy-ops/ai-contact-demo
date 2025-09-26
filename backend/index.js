// backend/index.js
require('dotenv').config();
const express = require('express');
const multer = require('multer');
const fs = require('fs');
const axios = require('axios');
const { OpenAIApi, Configuration } = require('openai');
const { PineconeClient } = require('@pinecone-database/pinecone');

const upload = multer({ dest: 'uploads/' });
const app = express();
app.use(express.json());

// OpenAI client
const openai = new OpenAIApi(new Configuration({ apiKey: process.env.OPENAI_API_KEY }));
// Pinecone client
const pinecone = new PineconeClient();

(async () => {
  if (process.env.PINECONE_API_KEY) {
    await pinecone.init({ apiKey: process.env.PINECONE_API_KEY, environment: process.env.PINECONE_ENV });
  }
})();

// 1) /upload - ingest files (pdf, txt)
app.post('/upload', upload.array('files'), async (req, res) => {
  // For demo keep simple: read text files, skip heavy pdf parsing
  // In production add pdf-parse etc to extract text
  const files = req.files;
  // for each file: extract text -> chunk -> embed -> upsert to Pinecone
  // (left as comments here; we'll provide helper later)
  res.json({ status: 'received', files: files.map(f => f.originalname) });
});

// 2) /query - receives a small audio blob, does STT -> RAG -> TTS -> returns base64 audio
app.post('/query', upload.single('audio'), async (req, res) => {
  try {
    // 1. send audio to Deepgram for transcription
    const audioPath = req.file.path;
    const dgResp = await axios({
      method: 'post',
      url: 'https://api.deepgram.com/v1/listen',
      headers: {
        'Authorization': `Token ${process.env.DEEPGRAM_API_KEY}`,
        'Content-Type': 'audio/wav' // match the blob MIME
      },
      data: fs.createReadStream(audioPath),
      params: { punctuate: true }
    });
    const transcript = dgResp.data.results.channels[0].alternatives[0].transcript;
    // 2. get embeddings for transcript, query Pinecone for relevant contexts
    const embResp = await openai.createEmbedding({ model: 'text-embedding-3-small', input: transcript });
    const queryVec = embResp.data.data[0].embedding;
    // Query Pinecone (example; replace indexName)
    const index = pinecone.Index(process.env.PINECONE_INDEX);
    const queryResult = await index.query({ vector: queryVec, topK: 4, includeMetadata: true, includeValues: false });
    const contexts = (queryResult.matches || []).map(m => m.metadata?.text).join('\n---\n');

    // 3. call OpenAI chat with retrieved context
    const system = "You are a helpful support agent. Use the context above to answer.";
    const userPrompt = `Context:\n${contexts}\n\nQuestion: ${transcript}`;
    const chatResp = await openai.createChatCompletion({
      model: 'gpt-4o-mini',
      messages: [{ role: 'system', content: system }, { role: 'user', content: userPrompt }],
      max_tokens: 300
    });
    const answer = chatResp.data.choices[0].message.content;

    // 4. send answer to ElevenLabs TTS, get audio (arraybuffer)
    const ttsResp = await axios({
      method: 'post',
      url: `https://api.elevenlabs.io/v1/text-to-speech/${process.env.ELEVEN_VOICE_ID}`,
      headers: { 'xi-api-key': process.env.ELEVENLABS_API_KEY, 'Content-Type': 'application/json' },
      data: { text: answer, model_id: 'eleven_multilingual_v2' },
      responseType: 'arraybuffer'
    });
    const audioBase64 = Buffer.from(ttsResp.data, 'binary').toString('base64');

    // cleanup uploaded audio
    fs.unlinkSync(audioPath);

    // 5. respond with base64 audio and the text (for transcript UI)
    res.json({ answer, audio_base64: audioBase64 });

  } catch (err) {
    console.error(err.response?.data || err.message || err);
    res.status(500).json({ error: 'processing_failed', detail: err.message });
  }
});

app.listen(4000, () => console.log('Backend listening on http://localhost:4000'));
