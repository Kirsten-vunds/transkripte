import OpenAI from 'openai';
import dotenv from 'dotenv';

dotenv.config();

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY
});

/**
 * Summarize text using OpenAI GPT
 * @param {string} text - Text to summarize
 * @param {string} summaryType - 'short', 'medium', or 'detailed'
 * @returns {Promise<string>}
 */
export async function summarizeText(text, summaryType = 'medium') {
  try {
    console.log('Starting summarization, type:', summaryType);

    const prompts = {
      short: `Erstelle eine kurze Zusammenfassung (3-5 Sätze) des folgenden Transkripts auf Deutsch:

${text}

Zusammenfassung:`,
      medium: `Erstelle eine strukturierte Zusammenfassung des folgenden Transkripts auf Deutsch. Gliedere sie in:
- Hauptthemen (3-5 Stichpunkte)
- Wichtige Details
- Kernaussagen

Transkript:
${text}

Zusammenfassung:`,
      detailed: `Erstelle eine ausführliche Zusammenfassung des folgenden Transkripts auf Deutsch. Gliedere sie in:
- Executive Summary (kurzer Überblick)
- Hauptthemen mit Details
- Wichtige Zitate oder Aussagen
- Action Items (falls vorhanden)
- Fazit

Transkript:
${text}

Zusammenfassung:`
    };

    const prompt = prompts[summaryType] || prompts.medium;

    const completion = await openai.chat.completions.create({
      model: 'gpt-4-turbo-preview',
      messages: [
        {
          role: 'system',
          content: 'Du bist ein hilfreicher Assistent, der präzise und strukturierte Zusammenfassungen von Transkripten erstellt.'
        },
        {
          role: 'user',
          content: prompt
        }
      ],
      temperature: 0.7,
      max_tokens: summaryType === 'short' ? 500 : summaryType === 'medium' ? 1500 : 3000
    });

    const summary = completion.choices[0].message.content;
    console.log('Summarization completed');

    return summary;
  } catch (error) {
    console.error('Summarization error:', error);
    throw new Error(`Zusammenfassung fehlgeschlagen: ${error.message}`);
  }
}
