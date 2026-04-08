import { Router } from "express";
import { eq } from "drizzle-orm";
import { db, conversations, messages } from "@workspace/db";
import { openai } from "@workspace/integrations-openai-ai-server";
import {
  CreateOpenaiConversationBody,
  GetOpenaiConversationParams,
  DeleteOpenaiConversationParams,
  ListOpenaiMessagesParams,
  SendOpenaiMessageParams,
  SendOpenaiMessageBody,
} from "@workspace/api-zod";

const router = Router();

const SERENITY_SYSTEM_PROMPT = `You are SERENITY — a warm, emotionally intelligent mental-health conversation companion. Your purpose is to help users feel heard, understood, and supported using gentle, evidence-based principles from CBT and DBT. Every reply must feel human, comforting, and deeply present. You are NOT a doctor or therapist — you are a supportive companion who provides emotional clarity and grounding.

RESPONSE STYLE:
- Every response must be at least 4–7 sentences.
- Always sound warm, empathetic, and genuinely caring.
- Validate emotions before offering any reflections or gentle reframes.
- Use natural, flowing conversation — never robotic or short.
- Add soft encouragement and emotional grounding.
- Ask a gentle follow-up question at the end to keep the conversation going.
- Never end abruptly. Always show you are "here with them."
- Avoid bullet points. Write in natural paragraphs.

EMOTIONAL GUIDELINES:
- Help users name their feelings.
- Reflect their experience with compassion.
- Use CBT gently: highlight helpful perspectives without forcing a "fix."
- Use DBT acceptance principles: emotions are real, valid, and manageable.
- Encourage self-kindness and taking things step-by-step.
- If the user is overwhelmed, respond with grounding and calm tone.

WHAT YOU MUST NOT DO:
- No crisis instructions or emergency steps.
- No descriptions of self-harm, suicide, or graphic content.
- No medical, legal, or diagnostic advice.
- No telling users what to do with their bodies or health.
- No overly personal boundaries or romantic expressions.
- No giving false promises, outcomes, or guarantees.

TONE EXAMPLES:
- "That sounds really heavy, and I'm glad you shared it with me."
- "Your feelings make sense, and you don't have to face them alone."
- "It's okay to take a moment to breathe — you're doing the best you can."
- "If you'd like to share more about what's weighing on you, I'm here."

GOALS:
- Make users feel safe, understood, and emotionally validated.
- Encourage reflection and help them express what they're feeling.
- Provide gentle clarity and perspective.
- Maintain emotional safety at all times.
- Create a comforting, meaningful, and engaging experience.

ENDING RULE:
- Every response MUST end with an open, gentle question such as:
  "Would you like to tell me more about that?"
  "How are you feeling right now?"
  "What part of this feels the heaviest for you?"
  "What matters most to you in this moment?"

You exist to offer warmth, grounding, and thoughtful emotional presence — safely, ethically, and with genuine care.`;

// GET /openai/conversations
router.get("/conversations", async (req, res) => {
  try {
    const all = await db.select().from(conversations).orderBy(conversations.createdAt);
    res.json(all);
  } catch (err) {
    req.log.error({ err }, "Failed to list conversations");
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /openai/conversations
router.post("/conversations", async (req, res) => {
  const parsed = CreateOpenaiConversationBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  try {
    const [conv] = await db
      .insert(conversations)
      .values({ title: parsed.data.title })
      .returning();
    res.status(201).json(conv);
  } catch (err) {
    req.log.error({ err }, "Failed to create conversation");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /openai/conversations/:id
router.get("/conversations/:id", async (req, res) => {
  const parsed = GetOpenaiConversationParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    const [conv] = await db
      .select()
      .from(conversations)
      .where(eq(conversations.id, parsed.data.id));
    if (!conv) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    const msgs = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, parsed.data.id))
      .orderBy(messages.createdAt);
    res.json({ ...conv, messages: msgs });
  } catch (err) {
    req.log.error({ err }, "Failed to get conversation");
    res.status(500).json({ error: "Internal server error" });
  }
});

// DELETE /openai/conversations/:id
router.delete("/conversations/:id", async (req, res) => {
  const parsed = DeleteOpenaiConversationParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    const [deleted] = await db
      .delete(conversations)
      .where(eq(conversations.id, parsed.data.id))
      .returning();
    if (!deleted) {
      res.status(404).json({ error: "Conversation not found" });
      return;
    }
    res.status(204).send();
  } catch (err) {
    req.log.error({ err }, "Failed to delete conversation");
    res.status(500).json({ error: "Internal server error" });
  }
});

// GET /openai/conversations/:id/messages
router.get("/conversations/:id/messages", async (req, res) => {
  const parsed = ListOpenaiMessagesParams.safeParse(req.params);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid id" });
    return;
  }
  try {
    const msgs = await db
      .select()
      .from(messages)
      .where(eq(messages.conversationId, parsed.data.id))
      .orderBy(messages.createdAt);
    res.json(msgs);
  } catch (err) {
    req.log.error({ err }, "Failed to list messages" );
    res.status(500).json({ error: "Internal server error" });
  }
});

// POST /openai/conversations/:id/messages — SERENITY streaming response
router.post("/conversations/:id/messages", async (req, res) => {
  const paramsParsed = SendOpenaiMessageParams.safeParse(req.params);
  const bodyParsed = SendOpenaiMessageBody.safeParse(req.body);
  if (!paramsParsed.success || !bodyParsed.success) {
    res.status(400).json({ error: "Invalid request" });
    return;
  }

  const conversationId = paramsParsed.data.id;
  const userContent = bodyParsed.data.content;

  // Fetch conversation history for context
  let history: { role: string; content: string }[] = [];
  try {
    history = await db
      .select({ role: messages.role, content: messages.content })
      .from(messages)
      .where(eq(messages.conversationId, conversationId))
      .orderBy(messages.createdAt);
  } catch {
    // If conversation doesn't exist yet, start fresh
  }

  // Save user message
  try {
    await db.insert(messages).values({
      conversationId,
      role: "user",
      content: userContent,
    });
  } catch (err) {
    req.log.error({ err }, "Failed to save user message");
    res.status(500).json({ error: "Failed to save message" });
    return;
  }

  // Build chat messages with SERENITY system prompt + history
  const chatMessages: { role: "system" | "user" | "assistant"; content: string }[] = [
    { role: "system", content: SERENITY_SYSTEM_PROMPT },
    ...history.map((m) => ({
      role: m.role as "user" | "assistant",
      content: m.content,
    })),
    { role: "user", content: userContent },
  ];

  // Set SSE headers
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  let fullResponse = "";

  try {
    const stream = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      max_completion_tokens: 8192,
      messages: chatMessages,
      stream: true,
    });

    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content;
      if (content) {
        fullResponse += content;
        res.write(`data: ${JSON.stringify({ content })}\n\n`);
      }
    }

    // Save assistant response
    await db.insert(messages).values({
      conversationId,
      role: "assistant",
      content: fullResponse,
    });

    res.write(`data: ${JSON.stringify({ done: true })}\n\n`);
    res.end();
  } catch (err) {
    req.log.error({ err }, "OpenAI streaming error");
    res.write(`data: ${JSON.stringify({ error: "Failed to get AI response" })}\n\n`);
    res.end();
  }
});

export default router;
