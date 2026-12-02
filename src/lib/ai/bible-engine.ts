import { generateBibleContent } from "./openrouter";
import { BIBLE_CATEGORIES, type ArtStyle, type BibleStoryPreset } from "./bible-stories";

export interface BibleBookInput {
  childName?: string;
  authorName?: string;
  targetAge: "3-5" | "4-8" | "9-12";
  categoryId: string;
  storyId: string;
  customTopic?: string;
  artStyle?: ArtStyle;
}

export interface BibleStoryPage {
  pageNumber: number;
  chapterTitle: string;
  narrativeText: string;
  illustrationPrompt: string;
  imageUrl?: string;
}

export interface GeneratedBibleStory {
  id: string;
  title: string;
  subtitle: string;
  scriptureRef: string;
  memoryVerse: string;
  bedtimePrayer: string;
  discussionQuestions: string[];
  summary: string;
  childName: string;
  authorName: string;
  targetAge: "3-5" | "4-8" | "9-12";
  category: string;
  bibleTopic: string;
  characterWardrobeAnchor: string;
  artStyle: ArtStyle;
  backgroundColor: string;
  fontFamily: string;
  coverImageUrl?: string;
  pages: BibleStoryPage[];
  modelUsed: string;
}

function findPreset(categoryId: string, storyId: string): { categoryLabel: string; preset: BibleStoryPreset } {
  const cat = BIBLE_CATEGORIES.find((c) => c.id === categoryId) || BIBLE_CATEGORIES[0];
  const preset = cat.stories.find((s) => s.id === storyId) || cat.stories[0];
  return { categoryLabel: cat.label, preset };
}

/**
 * Dynamic 12-Chapter Emergency Bible Story Engine (Never Fails / Never Crashes)
 * Creates a warm, biblically faithful 12-chapter children's bedtime storybook
 * tailored to the chosen Bible story, Child Name, Author, Age Tier, and Art Style.
 */
export function generateEmergencyBibleStory(
  input: BibleBookInput,
  categoryLabel: string,
  preset: BibleStoryPreset,
  artStyle: ArtStyle,
  author: string,
  child: string
): GeneratedBibleStory {
  const topic = input.customTopic?.trim() || preset.title;
  const anchor = preset.visualAnchor;
  const set = preset.setting;

  const pages: BibleStoryPage[] = [
    {
      pageNumber: 1,
      chapterTitle: "A Bright Morning Promise",
      narrativeText: `Long ago in ${set}, a wonderful Bible adventure was about to begin.\nGod was already watching over every tiny step with love.`,
      illustrationPrompt: `${anchor} in ${set} bathed in warm golden sunrise light, ${artStyle} children's Bible storybook illustration.`
    },
    {
      pageNumber: 2,
      chapterTitle: "A Gentle Listening Heart",
      narrativeText: `Even when days felt busy, God's friend remembered to pause and pray.\n"Lord, You are with me wherever I go," they whispered softly.`,
      illustrationPrompt: `${anchor} pausing peacefully in prayer under bright sunlit skies in ${set}, ${artStyle} storybook art.`
    },
    {
      pageNumber: 3,
      chapterTitle: "A Big Challenge Appears",
      narrativeText: `Suddenly, a very big test arrived — bigger than anyone expected!\nPeople around looked worried and wondered what could possibly happen next.`,
      illustrationPrompt: `${anchor} looking out thoughtfully over ${set} as an exciting challenge unfolds, warm kid-friendly non-scary ${artStyle} illustration.`
    },
    {
      pageNumber: 4,
      chapterTitle: "Choosing Courage Over Fear",
      narrativeText: `"Don't be afraid!" said God's faithful friend with bright, steady eyes.\n"God is bigger than any giant, storm, or worry we will ever see."`,
      illustrationPrompt: `${anchor} standing bravely with a warm reassuring smile and hopeful eyes, golden sunlight rays, ${artStyle} illustration.`
    },
    {
      pageNumber: 5,
      chapterTitle: "One Small Faithful Step",
      narrativeText: `With humble hands and a trusting heart, they stepped forward in faith.\nLittle steps become mighty miracles when placed in God's hands.`,
      illustrationPrompt: `${anchor} stepping forward cheerfully along a sunlit path in ${set}, ${artStyle} children's picture book style.`
    },
    {
      pageNumber: 6,
      chapterTitle: "A Quiet Prayer of Trust",
      narrativeText: `Before the biggest moment, they smiled up toward the bright blue sky.\n"Thank You, God, for giving me strength and peace today."`,
      illustrationPrompt: `${anchor} looking gently up toward a glowing golden sky filled with soft clouds and peace, ${artStyle} illustration.`
    },
    {
      pageNumber: 7,
      chapterTitle: "God Shows His Wonder",
      narrativeText: `Right on time, God worked a breathtaking wonder that amazed everyone!\nEvery heart saw that the Lord keeps every promise He makes.`,
      illustrationPrompt: `A radiant miraculous moment in ${set} with ${anchor} illuminated by warm golden heavenly glow, awe and wonder, ${artStyle} style.`
    },
    {
      pageNumber: 8,
      chapterTitle: "Cheers of Pure Joy",
      narrativeText: `Smiles broke out across the land as everyone celebrated God's goodness.\nSongs of gratitude floated upward like happy little birds.`,
      illustrationPrompt: `${anchor} celebrating joyfully with smiling friends and family in ${set}, warm festive golden light, ${artStyle} style.`
    },
    {
      pageNumber: 9,
      chapterTitle: "Sharing Kindness & Grace",
      narrativeText: `Instead of boasting, God's friend shared kindness with everyone nearby.\nFor true greatness in God's eyes always begins with a loving heart.`,
      illustrationPrompt: `${anchor} sharing kindness and helping neighbors warmly in ${set}, heartwarming ${artStyle} children's book art.`
    },
    {
      pageNumber: 10,
      chapterTitle: "A Treasure to Remember",
      narrativeText: `"Never forget what God did today!" the elders told the children.\n"The very same loving God walks beside ${child} every single day!"`,
      illustrationPrompt: `${anchor} smiling warmly beside happy children gathered around at sunset in ${set}, ${artStyle} storybook illustration.`
    },
    {
      pageNumber: 11,
      chapterTitle: "Stars of Peace Above",
      narrativeText: `As twilight painted the sky in velvet blue, gentle stars began to twinkle.\nPeace settled over the hills like a warm, cozy blanket.`,
      illustrationPrompt: `Tranquil starry night sky over ${set} with soft glowing moonbeams and peaceful lantern light, ${artStyle} bedtime illustration.`
    },
    {
      pageNumber: 12,
      chapterTitle: "Sweet Dreams, Little One",
      narrativeText: `Rest easy tonight, dear ${child}, knowing you are deeply loved by God.\nClose your eyes in peace — His faithful angels watch over you.`,
      illustrationPrompt: `Warm peaceful bedtime scene with twinkling golden stars, a gentle crescent moon, and a cozy sleeping lamb in ${set}, ${artStyle} illustration.`
    }
  ];

  return {
    id: "bible_emg_" + Math.random().toString(36).substring(2, 9),
    title: `${topic}: A Story of ${preset.moralHeart}`,
    subtitle: `A Personalized Children's Bible Storybook for ${child}`,
    scriptureRef: preset.scriptureRef,
    memoryVerse: preset.memoryVerse,
    bedtimePrayer: `Dear Jesus, thank You for the true story of ${topic}. Help ${child} to walk with ${preset.moralHeart.toLowerCase()} every day and sleep peacefully in Your loving arms tonight. Amen.`,
    discussionQuestions: [
      `What was your favorite moment in the story of ${topic}?`,
      `How did God show His love and care when things felt hard?`,
      `How can ${child} practice ${preset.moralHeart.toLowerCase()} tomorrow?`
    ],
    summary: `A gentle 12-chapter children's Bible storybook teaching ${preset.moralHeart} from ${preset.scriptureRef}.`,
    childName: child,
    authorName: author,
    targetAge: input.targetAge,
    category: categoryLabel,
    bibleTopic: topic,
    characterWardrobeAnchor: anchor,
    artStyle,
    backgroundColor: "vanilla",
    fontFamily: "Fredoka",
    pages,
    modelUsed: "emergency-bible-engine"
  };
}

export async function orchestrateBibleStory(
  input: BibleBookInput,
  apiKey?: string,
  cfAi?: any
): Promise<GeneratedBibleStory> {
  const { categoryLabel, preset } = findPreset(input.categoryId, input.storyId);
  const chosenStyle: ArtStyle = input.artStyle || "pixie";
  const author = input.authorName?.trim() || "A Loving Storyteller";
  const child = input.childName?.trim() || "Our Little Lamb";
  const topic = input.customTopic?.trim() || preset.title;

  const ageToneGuide =
    input.targetAge === "3-5"
      ? "Very gentle, soothing, reassuring bedtime cadence for ages 3-5. Zero scary imagery — focus on God's warmth, safety, and love."
      : input.targetAge === "9-12"
      ? "Engaging, vivid biblical storytelling for ages 9-12 with rich details, memorable dialogue, and inspiring faith takeaways."
      : "Warm, joyful, conversational picture-book tone for ages 4-8 with gentle wit, wonder, and clear biblical faithfulness.";

  const systemPrompt = `You are a gifted Christian children's picture book author and Bible illustrator art director.
CRITICAL RULES:
1. Write a biblically faithful, heartwarming children's picture book about "${topic}" (${preset.scriptureRef}) consisting of EXACTLY 12 distinct chapters (pages).
2. Tone for Ages ${input.targetAge}: ${ageToneGuide}
3. For EACH of the 12 chapters provide:
   - "chapterTitle": Catchy 2 to 5 word chapter title.
   - "narrativeText": STRICTLY AT MOST 2 LINES of text (1 to 2 bite-sized sentences).
   - "illustrationPrompt": Detailed, respectful, joyful children's book illustration prompt in "${chosenStyle}" style incorporating the EXACT locked character & wardrobe anchor verbatim: "${preset.visualAnchor}". Keep all scenes warm, bright, and kid-safe (never violent or frightening).
   - ANCIENT BIBLICAL WARDROBE RULE: Every single chapter MUST keep the character in the EXACT SAME ancient woven linen tunic style, identical sleeve length, identical eye & hair color, and simple twisted brown hemp rope tied around the waist (never modern buckle belts, never backpacks, never changing outfits across chapters).
   - ANATOMY RULE: Always compose full complete figures with exactly two complete arms ending in natural hands — never cut off arms at the elbow and never place extra hands or limbs behind characters or giants.
4. Also provide:
   - "scriptureRef": Exact Bible reference (e.g., "${preset.scriptureRef}").
   - "memoryVerse": Short kid-friendly Bible memory verse with reference.
   - "bedtimePrayer": A sweet 2-sentence bedtime prayer mentioning "${child}".
   - "discussionQuestions": Array of 3 warm parent-child bedtime talk questions.
5. Output ONLY valid JSON matching this exact structure (NOTE: Keep "subtitle" focused purely on the Bible theme — DO NOT include "For [Child]" or "Dedicated to" in the subtitle):
{
  "title": "Warm catchy storybook title",
  "subtitle": "A Heartwarming Bible Adventure of ${preset.moralHeart}",
  "scriptureRef": "${preset.scriptureRef}",
  "memoryVerse": "${preset.memoryVerse}",
  "bedtimePrayer": "Dear God, ...",
  "discussionQuestions": ["Q1?", "Q2?", "Q3?"],
  "summary": "One sentence summary and biblical lesson",
  "pages": [
    {
      "pageNumber": 1,
      "chapterTitle": "Chapter Title",
      "narrativeText": "Sentence one. Sentence two.",
      "illustrationPrompt": "${preset.visualAnchor} in [setting]..."
    }
  ]
}`;

  const userPrompt = `Create a 12-chapter children's Bible picture book:
- Bible Story / Topic: ${topic}
- Category: ${categoryLabel}
- Scripture Reference: ${preset.scriptureRef}
- Moral Theme: ${preset.moralHeart}
- Age Tier: Ages ${input.targetAge}
- Dedicated Child Name: "${child}"
- Author / Creator Name: "${author}"
- Art Style: ${chosenStyle}
- Visual Anchor: "${preset.visualAnchor}"

Remember: Exactly 12 chapters, max 2 lines of narrative text per chapter, joyful kid-friendly biblical art prompts. Return ONLY valid JSON.`;

  let aiResult: { content: string; modelUsed: string } | null = null;

  // Step 1: 10-model OpenRouter Free Cascade
  try {
    aiResult = await generateBibleContent(systemPrompt, userPrompt, apiKey);
  } catch (err) {
    console.warn("[BibleEngine] OpenRouter cascade unavailable, trying Cloudflare Workers AI:", err);
  }

  // Step 2: Cloudflare Workers AI Secondary Fallback
  if (!aiResult && cfAi) {
    try {
      const cfRes = await cfAi.run("@cf/meta/llama-3.1-8b-instruct", {
        messages: [
          { role: "system", content: systemPrompt },
          { role: "user", content: userPrompt }
        ],
        max_tokens: 2400,
        temperature: 0.7
      });
      if (cfRes?.response) {
        aiResult = { content: cfRes.response, modelUsed: "@cf/meta/llama-3.1-8b-instruct" };
      }
    } catch (cfErr) {
      console.warn("[BibleEngine] Cloudflare Workers AI fallback failed:", cfErr);
    }
  }

  // Step 3: Emergency 12-Chapter Bible Story Engine
  if (!aiResult || !aiResult.content) {
    return generateEmergencyBibleStory(input, categoryLabel, preset, chosenStyle, author, child);
  }

  let parsed: any;
  try {
    const match = aiResult.content.match(/\{[\s\S]*\}/);
    parsed = JSON.parse(match ? match[0] : aiResult.content);
  } catch {
    return generateEmergencyBibleStory(input, categoryLabel, preset, chosenStyle, author, child);
  }

  const rawPages: any[] = Array.isArray(parsed.pages) ? parsed.pages : [];
  if (rawPages.length < 4) {
    return generateEmergencyBibleStory(input, categoryLabel, preset, chosenStyle, author, child);
  }

  const pages: BibleStoryPage[] = rawPages.slice(0, 12).map((p, idx) => ({
    pageNumber: idx + 1,
    chapterTitle: p.chapterTitle || `Chapter ${idx + 1}`,
    narrativeText: p.narrativeText || p.text || "",
    illustrationPrompt: p.illustrationPrompt || p.prompt || `${preset.visualAnchor} in ${preset.setting}, ${chosenStyle} children's Bible storybook style`,
    imageUrl: undefined
  }));

  if (pages.length < 12) {
    const emergency = generateEmergencyBibleStory(input, categoryLabel, preset, chosenStyle, author, child);
    while (pages.length < 12) {
      const idx = pages.length;
      pages.push({ ...emergency.pages[idx], pageNumber: idx + 1 });
    }
  }

  return {
    id: "bible_" + Math.random().toString(36).substring(2, 9),
    title: parsed.title || `${topic}: A Bible Storybook`,
    subtitle: parsed.subtitle || `A Children's Bible Adventure of ${preset.moralHeart}`,
    scriptureRef: parsed.scriptureRef || preset.scriptureRef,
    memoryVerse: parsed.memoryVerse || preset.memoryVerse,
    bedtimePrayer: parsed.bedtimePrayer || `Dear God, thank You for the story of ${topic}. Bless ${child} with peaceful dreams tonight. Amen.`,
    discussionQuestions: Array.isArray(parsed.discussionQuestions) && parsed.discussionQuestions.length > 0
      ? parsed.discussionQuestions.slice(0, 3)
      : [
          `What did you love most about ${topic}?`,
          `How did God show His faithfulness in this story?`,
          `How can ${child} share God's love tomorrow?`
        ],
    summary: parsed.summary || `A 12-chapter children's Bible storybook from ${preset.scriptureRef}.`,
    childName: child,
    authorName: author,
    targetAge: input.targetAge,
    category: categoryLabel,
    bibleTopic: topic,
    characterWardrobeAnchor: preset.visualAnchor,
    artStyle: chosenStyle,
    backgroundColor: "vanilla",
    fontFamily: "Fredoka",
    pages,
    modelUsed: aiResult.modelUsed
  };
}
