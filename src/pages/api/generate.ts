import type { APIRoute } from 'astro';
import { orchestrateBibleStory } from '../../lib/ai/bible-engine';
import { env } from 'cloudflare:workers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const body = await request.json();
    const {
      childName = "Our Little Lamb",
      authorName = "Mom & Dad",
      targetAge = "4-8",
      categoryId = "ot-courage",
      storyId = "david-goliath",
      customTopic = "",
      artStyle = "pixie"
    } = body;

    const apiKey = (env as any)?.OPENROUTER_API_KEY || (typeof process !== "undefined" ? process.env.OPENROUTER_API_KEY : "");
    const cfAi = (env as any)?.AI;

    const story = await orchestrateBibleStory({
      childName,
      authorName,
      targetAge: targetAge as any,
      categoryId,
      storyId,
      customTopic,
      artStyle: artStyle as any
    }, apiKey, cfAi);

    const db = (env as any)?.DB;
    if (db) {
      try {
        await db.prepare(
          `INSERT INTO bible_stories (id, title, subtitle, scripture_ref, memory_verse, bedtime_prayer, summary, child_name, author_name, target_age, category, bible_story_topic, art_style, background_color, font_family)
           VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
        ).bind(
          story.id,
          story.title,
          story.subtitle,
          story.scriptureRef,
          story.memoryVerse,
          story.bedtimePrayer,
          story.summary,
          story.childName,
          story.authorName,
          story.targetAge,
          story.category,
          story.bibleTopic,
          story.artStyle,
          story.backgroundColor,
          story.fontFamily
        ).run();

        for (const page of story.pages) {
          await db.prepare(
            `INSERT INTO bible_pages (id, story_id, page_number, chapter_title, narrative_text, illustration_prompt, image_url)
             VALUES (?, ?, ?, ?, ?, ?, ?)`
          ).bind(
            `${story.id}_p${page.pageNumber}`,
            story.id,
            page.pageNumber,
            page.chapterTitle,
            page.narrativeText,
            page.illustrationPrompt,
            page.imageUrl || null
          ).run();
        }
      } catch (dbErr) {
        console.warn("[bibyBible D1] Save warning:", dbErr);
      }
    }

    return new Response(JSON.stringify({ success: true, story }), {
      status: 200,
      headers: { 'Content-Type': 'application/json' }
    });
  } catch (error: any) {
    return new Response(JSON.stringify({ success: false, error: error.message || 'Story generation failed' }), {
      status: 500,
      headers: { 'Content-Type': 'application/json' }
    });
  }
};
