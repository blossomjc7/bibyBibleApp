import { jsPDF } from "jspdf";
import type { GeneratedBibleStory } from "../ai/bible-engine";

function safeAddImage(doc: jsPDF, dataUrl: string, x: number, y: number, w: number, h: number) {
  try {
    const fmt = dataUrl.startsWith("data:image/png") ? "PNG" : "JPEG";
    doc.addImage(dataUrl, fmt, x, y, w, h, undefined, "FAST");
  } catch (e) {
    console.warn("[Bible PDF] Image embed skipped:", e);
  }
}

/**
 * Generates a Complete 32-Page Amazon KDP 8.5" x 8.5" Square Children's Bible Storybook PDF.
 * Structure:
 *  - Page 1: Illustrated Front Cover
 *  - Page 2: Title Page
 *  - Page 3: Copyright Page
 *  - Page 4: Personalized Child Dedication Page
 *  - Page 5: Framed Scripture Memory Verse Page
 *  - Page 6: Table of Contents (All 12 Chapters)
 *  - Pages 7–30: 12 Illustrated Story Spreads (Artwork Page + 2-Line Narrative Page)
 *  - Page 31: Bedtime Prayer & 3 Family Discussion Questions
 *  - Page 32: Closing Blessings & About Our Mission
 */
export function generateBible32PageEbook(story: GeneratedBibleStory) {
  const S = 8.5;
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: [S, S] });
  const year = new Date().getFullYear();
  const chapters = story.pages.slice(0, 12);

  // Clean subtitle: strictly remove any "For [Child]" or "Dedicated to..." text from cover
  let cleanSubtitle = story.subtitle || `A Heartwarming Bible Adventure of ${story.bibleTopic}`;
  cleanSubtitle = cleanSubtitle
    .replace(/\s*[-–—:]\s*For\s+.*$/i, "")
    .replace(/\s+for\s+.*$/i, "")
    .replace(/\s*[-–—:]\s*Dedicated\s+.*$/i, "")
    .replace(/\s*\(Dedicated\s+.*\)$/i, "")
    .trim();

  // =============================================================
  // PAGE 1: FULL-BLEED FRONT COVER (FROSTED OVERLAY, ZERO BORDERS, NO DEDICATION)
  // =============================================================
  const coverArt = (story as any).coverImageUrl || chapters.find((p) => p.imageUrl)?.imageUrl;
  if (coverArt) {
    // Full-bleed edge-to-edge background covering the entire 8.5" x 8.5" cover
    safeAddImage(doc, coverArt, 0, 0, S, S);
  } else {
    // Warm sunlit golden fallback background (no funny borders)
    doc.setFillColor(254, 243, 199);
    doc.rect(0, 0, S, S, "F");
  }

  // Semi-translucent frosted glass panels (opacity 0.84) matching Pinterest-style cover design
  try {
    const gStateFrost = (doc as any).GState ? new (doc as any).GState({ opacity: 0.84 }) : null;
    if (gStateFrost) (doc as any).setGState(gStateFrost);
  } catch {
    // fallback if GState unavailable
  }

  // Top frosted rounded banner for Title + Subtitle
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(0.95, 0.7, S - 1.9, 1.42, 0.24, 0.24, "F");

  // Bottom frosted rounded pill for Author Credit ONLY (no dedication on cover!)
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(S / 2 - 1.85, S - 1.02, 3.7, 0.54, 0.16, 0.16, "F");

  // Restore full opacity for crisp high-contrast typography
  try {
    const gStateOpaque = (doc as any).GState ? new (doc as any).GState({ opacity: 1.0 }) : null;
    if (gStateOpaque) (doc as any).setGState(gStateOpaque);
  } catch {
    // fallback
  }

  // Cover Main Title (Bold espresso brown at top)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.setTextColor(58, 22, 4);
  const titleLines = doc.splitTextToSize(story.title, S - 2.3);
  doc.text(titleLines, S / 2, titleLines.length > 1 ? 1.15 : 1.28, {
    align: "center",
    lineHeightFactor: 1.18
  });

  // Cover Subtitle (Clean italic amber — no child dedication)
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.setTextColor(180, 83, 9);
  const subY = titleLines.length > 1 ? 1.82 : 1.78;
  doc.text(doc.splitTextToSize(cleanSubtitle, S - 2.3)[0] || "", S / 2, subY, { align: "center" });

  // Cover Bottom Author Credit ONLY (Dedication lives exclusively on Page 4)
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11.5);
  doc.setTextColor(92, 34, 10);
  doc.text(`Written by ${story.authorName}`, S / 2, S - 0.69, { align: "center" });

  // Page 2: Title Page
  doc.addPage([S, S]);
  doc.setFillColor(255, 253, 247);
  doc.rect(0, 0, S, S, "F");
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(24);
  doc.text(doc.splitTextToSize(story.title, S - 1.8), S / 2, 2.7, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(13);
  doc.text(doc.splitTextToSize(story.subtitle, S - 2.0), S / 2, 3.7, { align: "center" });
  doc.setFont("helvetica", "bold");
  doc.setFontSize(11);
  doc.text(`Based on ${story.scriptureRef}  •  Ages ${story.targetAge}`, S / 2, 4.6, { align: "center" });
  doc.setFontSize(14);
  doc.text(`By ${story.authorName}`, S / 2, 6.6, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("2", S / 2, 8.05, { align: "center" });

  // Page 3: Copyright
  doc.addPage([S, S]);
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text(story.title, 0.9, 1.8);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(10);
  doc.text(
    [
      `Copyright © ${year} by ${story.authorName}.`,
      "All rights reserved.",
      "",
      `Scripture Inspiration: ${story.scriptureRef}`,
      `Dedicated To: ${story.childName}`,
      "",
      "Formatted in 8.5\" x 8.5\" Square Children's Picture Book Standard",
      "for bedtime reading, tablets, Kindle, and print keepsakes.",
      "",
      "Crafted with bibyBible Children's Storybook Studio",
      "https://bibybible.csaonlineshop.com"
    ],
    0.9,
    2.35,
    { lineHeightFactor: 1.55 }
  );
  doc.setFontSize(9);
  doc.text("3", S / 2, 8.05, { align: "center" });

  // Page 4: Dedication
  doc.addPage([S, S]);
  doc.setFillColor(255, 253, 247);
  doc.rect(0, 0, S, S, "F");
  doc.setDrawColor(217, 119, 6);
  doc.setLineWidth(0.03);
  doc.roundedRect(0.8, 1.4, S - 1.6, S - 2.8, 0.25, 0.25, "S");
  doc.setFont("helvetica", "bold");
  doc.setFontSize(16);
  doc.setTextColor(180, 83, 9);
  doc.text("THIS BIBLE STORYBOOK IS DEDICATED TO", S / 2, 2.5, { align: "center" });
  doc.setFontSize(28);
  doc.setTextColor(69, 26, 3);
  doc.text(story.childName, S / 2, 3.45, { align: "center" });
  doc.setFont("helvetica", "italic");
  doc.setFontSize(12.5);
  doc.text(
    [
      "May you always know how deeply God loves you,",
      "walk in courage and kindness every day,",
      "and treasure His Word in your heart forever.",
      "",
      `With endless love,`,
      `${story.authorName}`
    ],
    S / 2,
    4.35,
    { align: "center", lineHeightFactor: 1.6 }
  );
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("4", S / 2, 8.05, { align: "center" });

  // Page 5: Memory Verse Page
  doc.addPage([S, S]);
  doc.setFillColor(254, 249, 195);
  doc.rect(0, 0, S, S, "F");
  doc.setFillColor(255, 255, 255);
  doc.roundedRect(0.85, 1.8, S - 1.7, 4.9, 0.3, 0.3, "F");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(14);
  doc.text("OUR MEMORY BIBLE VERSE", S / 2, 2.8, { align: "center" });
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text(doc.splitTextToSize(`"${story.memoryVerse}"`, S - 2.5), S / 2, 3.85, { align: "center", lineHeightFactor: 1.5 });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.setTextColor(120, 53, 15);
  doc.text(`Read together tonight with ${story.childName}!`, S / 2, 5.9, { align: "center" });
  doc.setFontSize(9);
  doc.text("5", S / 2, 8.05, { align: "center" });

  // Page 6: Table of Contents
  doc.addPage([S, S]);
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(20);
  doc.text("Chapters Inside This Book", S / 2, 1.15, { align: "center" });
  let tocY = 1.8;
  chapters.forEach((ch, idx) => {
    const spreadStart = 7 + idx * 2;
    doc.setFont("helvetica", "bold");
    doc.setFontSize(11);
    doc.text(`Chapter ${idx + 1}: ${ch.chapterTitle}`, 1.0, tocY);
    doc.text(`Page ${spreadStart}`, S - 1.0, tocY, { align: "right" });
    tocY += 0.48;
  });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(9);
  doc.text("6", S / 2, 8.05, { align: "center" });

  // Pages 7–30: 12 Story Spreads (Artwork + 2-Line Chapter Text)
  chapters.forEach((ch, idx) => {
    const artPage = 7 + idx * 2;
    const textPage = artPage + 1;

    // Illustration Page
    doc.addPage([S, S]);
    doc.setFillColor(255, 253, 247);
    doc.rect(0, 0, S, S, "F");
    if (ch.imageUrl) {
      safeAddImage(doc, ch.imageUrl, 0.55, 0.55, 7.4, 7.1);
    } else {
      doc.setDrawColor(217, 119, 6);
      doc.setLineWidth(0.02);
      doc.roundedRect(0.85, 0.85, 6.8, 6.5, 0.25, 0.25, "S");
      doc.setFont("helvetica", "bold");
      doc.setFontSize(14);
      doc.setTextColor(180, 83, 9);
      doc.text(`Chapter ${idx + 1}: ${ch.chapterTitle}`, S / 2, 3.85, { align: "center" });
      doc.setFont("helvetica", "italic");
      doc.setFontSize(10);
      doc.text(doc.splitTextToSize(ch.illustrationPrompt, 5.5), S / 2, 4.35, { align: "center" });
    }
    doc.setTextColor(120, 53, 15);
    doc.setFont("helvetica", "normal");
    doc.setFontSize(9);
    doc.text(String(artPage), S / 2, 8.05, { align: "center" });

    // Narrative Text Page
    doc.addPage([S, S]);
    doc.setFillColor(255, 253, 247);
    doc.rect(0, 0, S, S, "F");
    doc.setTextColor(180, 83, 9);
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`CHAPTER ${idx + 1}`, S / 2, 2.55, { align: "center" });
    doc.setTextColor(69, 26, 3);
    doc.setFontSize(22);
    doc.text(doc.splitTextToSize(ch.chapterTitle, S - 1.8), S / 2, 3.15, { align: "center" });

    doc.setFont("helvetica", "normal");
    doc.setFontSize(16);
    const lines = doc.splitTextToSize(ch.narrativeText, S - 1.8);
    doc.text(lines, S / 2, 4.4, { align: "center", lineHeightFactor: 1.65 });

    doc.setFontSize(9);
    doc.setTextColor(120, 53, 15);
    doc.text(String(textPage), S / 2, 8.05, { align: "center" });
  });

  // Page 31: Bedtime Prayer & Family Discussion
  doc.addPage([S, S]);
  doc.setFillColor(255, 250, 235);
  doc.rect(0, 0, S, S, "F");
  doc.setTextColor(180, 83, 9);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(18);
  doc.text("Our Bedtime Prayer", S / 2, 1.35, { align: "center" });

  doc.setFillColor(255, 255, 255);
  doc.roundedRect(0.85, 1.65, S - 1.7, 2.2, 0.25, 0.25, "F");
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(13);
  doc.text(doc.splitTextToSize(story.bedtimePrayer, S - 2.3), S / 2, 2.35, { align: "center", lineHeightFactor: 1.55 });

  doc.setFont("helvetica", "bold");
  doc.setFontSize(15);
  doc.setTextColor(180, 83, 9);
  doc.text("Bedtime Talk Together", S / 2, 4.55, { align: "center" });

  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  let qY = 5.15;
  story.discussionQuestions.forEach((q, i) => {
    const wrapped = doc.splitTextToSize(`${i + 1}. ${q}`, S - 1.8);
    doc.text(wrapped, 0.95, qY, { lineHeightFactor: 1.45 });
    qY += wrapped.length * 0.3 + 0.3;
  });
  doc.setFontSize(9);
  doc.text("31", S / 2, 8.05, { align: "center" });

  // Page 32: Closing Blessings & About
  doc.addPage([S, S]);
  doc.setFillColor(255, 253, 247);
  doc.rect(0, 0, S, S, "F");
  doc.setTextColor(69, 26, 3);
  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(`Goodnight, ${story.childName}!`, S / 2, 2.6, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(12);
  doc.text(
    [
      "Thank you for sharing God's Word at bedtime tonight.",
      "Every story in Scripture reminds us of His unfailing love,",
      "protection, courage, and grace for every little heart.",
      "",
      "Explore All 3 Family Creative Studios:",
      "• Children's Bible Storybooks: https://bibybible.csaonlineshop.com",
      "• Magical Bedtime Storybooks: https://bibyapp.csaonlineshop.com",
      "• Bold-Line Kids Coloring Books: https://bibycoloring.csaonlineshop.com"
    ],
    S / 2,
    3.55,
    { align: "center", lineHeightFactor: 1.6 }
  );
  doc.setFontSize(9);
  doc.text("32", S / 2, 8.05, { align: "center" });

  const slug = story.title.toLowerCase().replace(/[^a-z0-9]+/g, "-").slice(0, 42) || "biby-bible-storybook";
  doc.save(`${slug}-32page-kdp.pdf`);
}

/**
 * Pure Text Bedtime Bible Reader PDF (Token Saver)
 */
export function generateBibleReaderPdf(story: GeneratedBibleStory) {
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: "letter" });
  const W = 8.5;

  doc.setFont("helvetica", "bold");
  doc.setFontSize(22);
  doc.text(doc.splitTextToSize(story.title, W - 1.5), W / 2, 1.0, { align: "center" });
  doc.setFont("helvetica", "normal");
  doc.setFontSize(11);
  doc.text(`${story.scriptureRef}  •  Dedicated to ${story.childName}  •  By ${story.authorName}`, W / 2, 1.55, { align: "center" });

  doc.setFont("helvetica", "italic");
  doc.setFontSize(10.5);
  doc.text(doc.splitTextToSize(`Memory Verse: ${story.memoryVerse}`, W - 1.8), W / 2, 1.95, { align: "center" });

  let y = 2.55;
  story.pages.forEach((p, idx) => {
    if (y > 9.5) {
      doc.addPage();
      y = 1.0;
    }
    doc.setFont("helvetica", "bold");
    doc.setFontSize(12);
    doc.text(`Chapter ${idx + 1}: ${p.chapterTitle}`, 0.85, y);
    y += 0.24;
    doc.setFont("helvetica", "normal");
    doc.setFontSize(11);
    const wrapped = doc.splitTextToSize(p.narrativeText, W - 1.7);
    doc.text(wrapped, 0.85, y, { lineHeightFactor: 1.4 });
    y += wrapped.length * 0.22 + 0.28;
  });

  if (y > 8.6) {
    doc.addPage();
    y = 1.0;
  }
  doc.setFont("helvetica", "bold");
  doc.setFontSize(13);
  doc.text("Bedtime Prayer", 0.85, y + 0.2);
  doc.setFont("helvetica", "italic");
  doc.setFontSize(11);
  doc.text(doc.splitTextToSize(story.bedtimePrayer, W - 1.7), 0.85, y + 0.48, { lineHeightFactor: 1.45 });

  doc.save("biby-bible-bedtime-reader.pdf");
}

/**
 * Standalone Bible Art Album PDF
 */
export function generateBibleArtAlbumPdf(title: string, images: { url: string; title?: string; prompt: string }[]) {
  const S = 8.5;
  const doc = new jsPDF({ orientation: "portrait", unit: "in", format: [S, S] });
  images.forEach((img, idx) => {
    if (idx > 0) doc.addPage([S, S]);
    doc.setFillColor(255, 253, 247);
    doc.rect(0, 0, S, S, "F");
    doc.setFont("helvetica", "bold");
    doc.setFontSize(14);
    doc.setTextColor(69, 26, 3);
    doc.text(img.title || `${title} — Scene ${idx + 1}`, S / 2, 0.65, { align: "center" });
    safeAddImage(doc, img.url, 0.75, 0.9, 7.0, 6.8);
  });
  doc.save("biby-bible-art-album.pdf");
}
