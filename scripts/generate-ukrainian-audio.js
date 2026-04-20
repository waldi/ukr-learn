#!/usr/bin/env node

const fs = require("node:fs/promises");
const path = require("node:path");
const OpenAI = require("openai");
const data = require("../app/data.js");

const apiKey = process.env.OPENAI_API_KEY;
const model = process.env.OPENAI_TTS_MODEL || "gpt-4o-mini-tts";
const voice = process.env.OPENAI_TTS_VOICE || "nova";
const forceRegenerate = process.argv.includes("--force");
const projectRoot = path.resolve(__dirname, "..");
const outputDir = path.join(projectRoot, "app", "audio");

function getOutputFileName(transliteration) {
  const normalized = transliteration.trim().toLowerCase();

  if (!/^[a-z0-9_-]+$/.test(normalized)) {
    throw new Error(
      `Invalid transliteration for filename generation: ${transliteration}`,
    );
  }

  return `${normalized}.mp3`;
}

async function ensureUniqueFileNames(words) {
  const seenNames = new Set();

  for (const item of words) {
    const fileName = getOutputFileName(item.transliteration);

    if (seenNames.has(fileName)) {
      throw new Error(`Duplicate output filename detected: ${fileName}`);
    }

    seenNames.add(fileName);
  }
}

async function generateAudio() {
  if (!apiKey) {
    throw new Error("Set OPENAI_API_KEY before running this script.");
  }

  await ensureUniqueFileNames(data);
  await fs.mkdir(outputDir, { recursive: true });

  const client = new OpenAI({ apiKey });

  let createdCount = 0;
  let skippedCount = 0;

  for (const [index, item] of data.entries()) {
    const fileName = getOutputFileName(item.transliteration);
    const outputPath = path.join(outputDir, fileName);

    try {
      if (!forceRegenerate) {
        await fs.access(outputPath);
        skippedCount += 1;
        console.log(
          `[${index + 1}/${data.length}] Skipping ${fileName} (already exists)`,
        );
        continue;
      }
    } catch {
      // File does not exist yet.
    }

    console.log(`[${index + 1}/${data.length}] Generating ${fileName}`);

    const response = await client.audio.speech.create({
      model,
      voice,
      input: item.word,
      instructions: `Pronounce the Ukrainian word "${item.word}" clearly and naturally in Ukrainian. The output should be a single word without any additional sounds or silence at the beginning or end.`,
    });

    const buffer = Buffer.from(await response.arrayBuffer());
    await fs.writeFile(outputPath, buffer);
    createdCount += 1;
  }

  console.log(
    `Finished. Created ${createdCount} files, skipped ${skippedCount} existing files.`,
  );
}

generateAudio().catch((error) => {
  console.error(error.message);
  process.exitCode = 1;
});
