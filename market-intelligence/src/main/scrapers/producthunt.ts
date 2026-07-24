import puppeteer from 'puppeteer';
import db from '../db';
import { analyzeProject } from '../services/analyst';

export async function scrapeProductHunt() {
  console.log('Starting ProductHunt Scrape...');
  const browser = await puppeteer.launch({ 
    headless: true,
    args: ['--no-sandbox', '--disable-setuid-sandbox']
  });
  
  try {
    const page = await browser.newPage();
    await page.setUserAgent('Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36');
    
    await page.goto('https://www.producthunt.com/', { waitUntil: 'networkidle2', timeout: 60000 });
    
    // Scrape top-voted products of the day
    const products = await page.evaluate(() => {
      const items = Array.from(document.querySelectorAll('[data-test^="post-item-"]'));
      return items.map(item => {
        const nameElement = item.querySelector('[data-test^="post-name-"]');
        const name = nameElement?.textContent?.trim() || 'Unknown';
        
        // Tagline is usually in the parent div of the name, as a text node or sibling
        const description = nameElement?.parentElement?.textContent?.replace(name, '').trim() || '';
        
        const url = (item.querySelector('a[href^="/products/"]') as HTMLAnchorElement)?.href || 
                    (item.querySelector('a') as HTMLAnchorElement)?.href || '';
        
        return { name, description, url };
      });
    });

    console.log(`Scraped ${products.length} products from ProductHunt. Starting AI Analysis...`);

    const stmt = db.prepare(`
      INSERT INTO projects (name, description, url, source, tags, mis_score, search_volume, competition_difficulty, trend_coefficient, complexity, track)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    `);

    for (const prod of products.slice(0, 5)) {
      const analysis = await analyzeProject({
        ...prod,
        source: 'ProductHunt'
      });

      if (analysis) {
        stmt.run(
          prod.name,
          prod.description,
          prod.url,
          'ProductHunt',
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

    return { success: true, count: 5 };
  } catch (error: any) {
    console.error('ProductHunt Scrape Failed:', error);
    throw error;
  } finally {
    await browser.close();
  }
}
