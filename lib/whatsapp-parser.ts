import { Conversation, Message } from "@/types/audit";

const patterns = [/^(\d{1,2}[/.]\d{1,2}[/.]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?\s?(?:AM|PM|am|pm)?)\s+-\s+([^:]+):\s?(.*)$/i, /^\[(\d{1,2}[/.]\d{1,2}[/.]\d{2,4}),?\s+(\d{1,2}:\d{2}(?::\d{2})?)\]\s+([^:]+):\s?(.*)$/i];
const ignored = /messages and calls are end-to-end encrypted|<media omitted>|this message was deleted|image omitted|video omitted|sticker omitted/i;
export function parseWhatsAppChat(text: string, filename: string): Conversation {
  const messages: Message[] = []; let current: Message | null = null;
  text.replace(/^\uFEFF/, "").split(/\r?\n/).forEach((line, index) => {
    let match: RegExpMatchArray | null = null;
    for (const pattern of patterns) { const candidate = line.match(pattern); if (candidate) { match = candidate; break; } }
    if (match) {
      const [, date, time, speaker, content] = match;
      if (ignored.test(content) || !content.trim()) { current = null; return; }
      current = { id: `${filename}-${index}`, timestamp: `${date} ${time}`, speaker: speaker.trim(), role: /counselor|advisor|edoofa/i.test(speaker) ? "counselor" : "lead", content: content.trim(), lineNumber: index + 1 };
      messages.push(current);
    } else if (current && line.trim()) current.content += `\n${line.trim()}`;
  });
  if (!messages.length) throw new Error("No WhatsApp messages found. Export the chat as a .txt file with timestamps.");
  const participants = [...new Set(messages.map(m => m.speaker))];
  return { id: crypto.randomUUID(), filename, participants, messages, counselor: messages.find(m => m.role === "counselor")?.speaker, messageCount: messages.length, createdAt: new Date().toISOString() };
}
