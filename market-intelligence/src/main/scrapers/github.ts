import axios from 'axios';
import db from '../db';
import { analyzeProject } from '../services/analyst';

export async function scrapeGitHubTrending() {
  console.log('Starting GitHub Star Velocity Check...');
  
  try {
    // Note: Scraping trending is easier via unofficial API or simple HTML parse
    // For velocity, we'll fetch some trending repos
    const response = await axios.get('https://api.github.com/search/repositories?q=created:>2026-02-01&sort=stars&order=desc', {
      headers: { 'User-Agent': 'MarketIntelBot/1.0' }
    });

    const repos = response.data.items;
    console.log(`Found ${repos.length} new high-velocity repos on GitHub`);

    const stmt = db.prepare(`
      INSERT INTO projects (name, description, url, source, tags, mis_score, search_volume, competition_difficulty, trend_coefficient, complexity, track)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const repo of repos.slice(0, 10)) {
      const analysis = await analyzeProject({
        name: repo.name,
        description: repo.description || '',
        url: repo.html_url,
        source: 'GitHub'
      });

      if (analysis) {
        stmt.run(
          repo.name,
          repo.description || '',
          repo.html_url,
          'GitHub',
          analysis.category,
          analysis.mis_score,
          analysis.search_volume,
          analysis.competition,
          analysis.trend,
          analysis.complexity,
          analysis.track
        );
      }
    }

    return { success: true, count: 10 };
  } catch (error: any) {
    console.error('GitHub Scrape Failed:', error);
    throw error;
  }
}
