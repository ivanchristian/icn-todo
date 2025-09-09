    import { Injectable, BadRequestException } from '@nestjs/common';
    import OpenAI from 'openai';

    @Injectable()
    export class SuggestionsService {
      private client: OpenAI;

      constructor() {
        this.client = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
      }

      async suggest(input: string): Promise<string[]> {
        if (!input || input.trim().length === 0) throw new BadRequestException('input is required');
        if (!process.env.OPENAI_API_KEY) throw new BadRequestException('OPENAI_API_KEY not set');

        const prompt = `User goal: "${input}".
Return exactly 3 short, concrete todo tasks as a JSON array of strings. No extra text.`;

        const res = await this.client.chat.completions.create({
          model: "gpt-4o-mini",
          messages: [
            { role: "system", content: "You are a concise assistant for breaking goals into actionable todos." },
            { role: "user", content: prompt }
          ],
          temperature: 0.5,
        });

        const content = res.choices?.[0]?.message?.content || "[]";
        try {
          const parsed = JSON.parse(content as string);
          if (Array.isArray(parsed)) return parsed.slice(0,3).map(String);
          return [];
        } catch {
          return String(content).split('\n').filter(Boolean).slice(0,3);
        }
      }
    }
