import type { APIRoute } from 'astro';
import { env } from 'cloudflare:workers';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  try {
    const { prompt, style = "pixie", pageId, characterWardrobeAnchor = "" } = await request.json();

    if (!prompt) {
      return new Response(JSON.stringify({ success: false, error: "Prompt is required" }), {
        status: 400,
        headers: { "Content-Type": "application/json" }
      });
    }

    const ai = (env as any)?.AI;
    if (!ai) {
      return new Response(JSON.stringify({
        success: false,
        error: "Cloudflare Workers AI binding (env.AI) is not available"
      }), {
        status: 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    let styleModifier = "";
    if (style === "pixie") {
      styleModifier = ", whimsical children's Bible storybook gouache illustration, warm sunlit golden light, gentle friendly expressive eyes, peaceful non-scary kid-safe atmosphere, award-winning picture book quality";
    } else if (style === "watercolor") {
      styleModifier = ", gentle dreamy watercolor children's Bible illustration, soft warm pastel washes, delicate storybook pencil lines, calm peaceful bedtime mood";
    } else {
      styleModifier = ", vibrant 3D animated film style children's Bible scene, Pixar Disney inspired warm cinematic lighting, joyful expressive friendly characters, kid-safe smooth render";
    }

    // Strict Ancient Biblical Era Wardrobe & Identity Consistency Lock:
    // Ensures identical tunic cut, matching sleeves, brown hemp rope waist cord (never modern buckle belts or backpacks),
    // and consistent eye color/hair from Chapter 1 to Chapter 12.
    const wardrobePrefix = characterWardrobeAnchor.trim()
      ? `LOCKED CHARACTER & WARDROBE (MUST STAY IDENTICAL): ${characterWardrobeAnchor.trim()}. SCENE ACTION: `
      : "";

    const ancientEraGuard =
      "historically authentic ancient biblical era clothing throughout: simple woven linen tunics with matching identical sleeves, plain twisted brown hemp rope tied around the waist as a belt, woven cloaks and ancient leather sandals, strictly NO modern buckle belts, NO backpacks, NO buttons, NO zippers, NO modern shoes, NO mismatched sleeves, keep exact same hair color, eye color, and clothing design consistent";

    // Strict Human & Character Anatomical Guardrail:
    const anatomyGuard =
      "strictly anatomically correct complete human and animal proportions, every person has exactly two complete full-length arms ending in natural hands with five fingers, two legs, full unbroken limbs, no chopped or missing hands, no severed forearms, no extra hands or third arm appearing behind any character or giant, no floating limbs, natural joyful non-creepy faces";

    const fullPrompt = `${wardrobePrefix}${prompt}${styleModifier}, ${ancientEraGuard}, ${anatomyGuard}, respectful joyful biblical children's art, completely kid-safe, full-bleed storybook scene, high quality, no text, no words, no letters, no borders`;

    const IMAGE_MODELS = [
      "@cf/black-forest-labs/flux-1-schnell",
      "@cf/bytedance/stable-diffusion-xl-lightning",
      "@cf/stabilityai/stable-diffusion-xl-base-1.0"
    ];

    let base64Image: string | null = null;
    let lastError: any = null;
    let quotaExceeded = false;

    for (const model of IMAGE_MODELS) {
      try {
        const response = await ai.run(model, { prompt: fullPrompt });
        if (response && response.image) {
          base64Image = `data:image/jpeg;base64,${response.image}`;
          break;
        }
      } catch (modelErr: any) {
        lastError = modelErr;
        const msg = String(modelErr?.message || modelErr);
        if (msg.includes("4006") || msg.includes("daily free allocation") || msg.includes("neurons")) {
          quotaExceeded = true;
        }
        console.warn(`[Bible Image Failover] ${model} failed:`, msg);
      }
    }

    if (!base64Image) {
      return new Response(JSON.stringify({
        success: false,
        error: quotaExceeded ? "daily_quota_exceeded" : (lastError?.message || "Failed to generate illustration"),
        isQuotaExceeded: quotaExceeded
      }), {
        status: quotaExceeded ? 429 : 500,
        headers: { "Content-Type": "application/json" }
      });
    }

    const db = (env as any)?.DB;
    if (db && pageId) {
      try {
        await db.prepare("UPDATE bible_pages SET image_url = ? WHERE id = ?").bind(base64Image, pageId).run();
      } catch (err) {
        console.warn("[bibyBible D1] Could not update page image:", err);
      }
    }

    return new Response(JSON.stringify({ success: true, imageUrl: base64Image }), {
      status: 200,
      headers: { "Content-Type": "application/json" }
    });
  } catch (err: any) {
    const isQuota = String(err?.message || "").includes("4006") || String(err?.message || "").includes("daily free allocation");
    return new Response(JSON.stringify({
      success: false,
      error: isQuota ? "daily_quota_exceeded" : (err.message || "Failed to generate illustration"),
      isQuotaExceeded: isQuota
    }), {
      status: isQuota ? 429 : 500,
      headers: { "Content-Type": "application/json" }
    });
  }
};
