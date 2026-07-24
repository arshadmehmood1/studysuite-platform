import axios from 'axios';
import 'dotenv/config';

export interface ScrapedProject {
  name: string;
  description: string;
  url: string;
  source: string;
}

export async function analyzeProject(project: ScrapedProject) {
  // Using Local LLM (Ollama) instead of OpenAI
  const localAiEndpoint = process.env.LOCAL_AI_ENDPOINT || 'http://localhost:11434/v1';
  const modelName = process.env.LOCAL_AI_MODEL || 'llama3';

  try {
    const response = await axios.post(`${localAiEndpoint}/chat/completions`, {
      model: modelName,
      messages: [
        {
          role: 'system',
          content: `You are a market intelligence analyst. 
          Analyze the following tool and return a JSON object with: 
          {
            "category": "string",
            "sentiment": "positive/negative/neutral",
            "search_volume_estimate": number,
            "competition_difficulty": number (0-100),
            "trend_coefficient": number (0.5-2.0),
            "development_complexity": number (1-10),
            "track": "StudySuite" or "Standalone"
          }
          - StudySuite: Tools that aid students (education, citations, productivity, focus, simulators).
          - Standalone: Simple tools with high traffic potential (micro-SaaS, widgets, simple ads, calculators).`
        },
        {
          role: 'user',
          content: `Project Name: ${project.name}\nDescription: ${project.description}\nSource: ${project.source}`
        }
      ],
      response_format: { type: 'json_object' }
    });

    const analysis = JSON.parse(response.data.choices[0].message.content);
    
    // MIS Calculation Logic: (SV * Trend) / (Comp * (Complexity/2))
    const sv = analysis.search_volume_estimate || 0;
    const trend = analysis.trend_coefficient || 1.0;
    const comp = analysis.competition_difficulty || 10;
    const complexity = analysis.development_complexity || 5;
    const track = analysis.track || 'Standalone';
    
    // Adjusted Score: Simple standalone apps get a huge boost even with lower volume.
    const misScore = ((sv * trend) / (comp * (complexity / 2))).toFixed(1);

    return {
      category: `${analysis.category} (${track})`,
      sentiment: analysis.sentiment || 'Neutral',
      mis_score: parseFloat(misScore),
      search_volume: sv,
      competition: comp,
      trend: trend,
      complexity: complexity,
      track: track
    };
  } catch (error: any) {
    console.warn(`Local AI Analysis failed (is Ollama running?): ${error.message}. Using fallback mock scoring.`);
    return {
      category: 'General (MVP)',
      sentiment: 'Neutral',
      mis_score: 75.0,
      search_volume: 5000,
      competition: 20,
      trend: 1.1,
      complexity: 3
    };
  }
}
