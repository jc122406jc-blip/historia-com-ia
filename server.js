
import express from "express";
import cors from "cors";
import OpenAI from "openai";

const app = express();

app.use(cors());
app.use(express.json({ limit: "2mb" }));

const client = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

const MODEL = process.env.OPENAI_TEXT_MODEL || "gpt-4.1-mini";

app.get("/", (req, res) => {
  res.send("Servidor de histórias funcionando!");
});

app.get("/health", (req, res) => {
  res.json({ ok: true });
});

// CRIAR HISTÓRIA
app.post("/api/story", async (req, res) => {
  try {
    const {
      idea,
      genre,
      length,
      characters,
      audience
    } = req.body;

    if (!idea || typeof idea !== "string") {
      return res.status(400).json({
        error: "Escreva uma ideia para a história."
      });
    }

    const sizes = {
      curta: "aproximadamente 400 palavras",
      media: "aproximadamente 800 palavras",
      longa: "aproximadamente 1400 palavras"
    };

    const prompt = `
Crie uma história original em português brasileiro.

Gênero: ${genre}
Tamanho: ${sizes[length] || sizes.media}
Personagens: ${characters || "Crie personagens adequados"}
Público: ${audience}
Ideia: ${idea}

Crie um título e uma história envolvente,
com começo, desenvolvimento e final.
`;

    const response = await client.responses.create({
      model: MODEL,
      input: prompt
    });

    const story = response.output_text;

    if (!story) {
      throw new Error("A IA não retornou uma história.");
    }

    const title = story.split("\n")[0]
      .replace(/^#+\s*/, "")
      .replace(/\*/g, "")
      .slice(0, 120);

    res.json({
      title,
      story
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Erro ao gerar história. Confira a chave e os créditos da API."
    });
  }
});

// CRIAR ILUSTRAÇÃO
app.post("/api/image", async (req, res) => {
  try {
    const { title, story } = req.body;

    if (!story) {
      return res.status(400).json({
        error: "Crie uma história primeiro."
      });
    }

    const result = await client.images.generate({
      model: "gpt-image-1",
      prompt: `Crie uma ilustração original para a história ${title}. 
      Cena: ${story.slice(0, 1000)}.
      Não inclua letras, palavras ou marcas.`,
      size: "1024x1024"
    });

    res.json({
      image: result.data[0].b64_json
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Não foi possível gerar a imagem."
    });
  }
});

// CRIAR NARRAÇÃO
app.post("/api/speech", async (req, res) => {
  try {
    const { text } = req.body;

    if (!text || typeof text !== "string") {
      return res.status(400).json({
        error: "Não há história para narrar."
      });
    }

    if (text.length > 12000) {
      return res.status(400).json({
        error: "A história está muito longa para uma única narração."
      });
    }

    const audio = await client.audio.speech.create({
      model: "gpt-4o-mini-tts",
      voice: "nova",
      input: text,
      response_format: "mp3"
    });

    const buffer = Buffer.from(await audio.arrayBuffer());

    res.json({
      audio: buffer.toString("base64")
    });

  } catch (error) {
    console.error(error);

    res.status(500).json({
      error: "Não foi possível criar a narração."
    });
  }
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log("Servidor funcionando na porta " + PORT);
});
