import React, { useState } from 'react';
import {
  Sparkles,
  ChevronRight,
  ChevronLeft,
  Palette,
  Type,
  Loader2,
  Image as ImageIcon,
  Download,
  Paintbrush,
  BookOpen,
  User,
  Heart,
  FileText,
  Copy,
  Check,
  X,
  Clock,
  Wand2,
  Star
} from 'lucide-react';
import { BIBLE_CATEGORIES, ART_STYLES, type ArtStyle } from '../lib/ai/bible-stories';
import type { GeneratedBibleStory } from '../lib/ai/bible-engine';
import {
  generateBible32PageEbook,
  generateBibleReaderPdf,
  generateBibleArtAlbumPdf
} from '../lib/pdf/bible-ebook';

export default function BibleStudio() {
  const [studioMode, setStudioMode] = useState<'full' | 'images' | 'story'>('full');

  const [loading, setLoading] = useState(false);
  const [stepMessage, setStepMessage] = useState('');
  const [story, setStory] = useState<GeneratedBibleStory | null>(null);
  const [currentPage, setCurrentPage] = useState(0);
  const [generatingImage, setGeneratingImage] = useState(false);
  const [copiedText, setCopiedText] = useState(false);
  const [quotaModalOpen, setQuotaModalOpen] = useState(false);

  // Standalone Magic Bible Canvas State
  const [imagePrompt, setImagePrompt] = useState(
    'Young shepherd boy David with curly hair kneeling by a sparkling brook picking five smooth river stones in sunlit green hills'
  );
  const [standaloneImages, setStandaloneImages] = useState<{ url: string; prompt: string; id: string }[]>([]);
  const [paintingStandalone, setPaintingStandalone] = useState(false);

  // Form inputs
  const [childName, setChildName] = useState('Maya');
  const [authorName, setAuthorName] = useState('Mom & Dad');
  const [targetAge, setTargetAge] = useState<'3-5' | '4-8' | '9-12'>('4-8');
  const [categoryId, setCategoryId] = useState(BIBLE_CATEGORIES[0].id);
  const [storyId, setStoryId] = useState(BIBLE_CATEGORIES[0].stories[0].id);
  const [customTopic, setCustomTopic] = useState('');
  const [artStyle, setArtStyle] = useState<ArtStyle>('pixie');

  // Reader customization
  const [bgTheme, setBgTheme] = useState('vanilla');
  const [fontFamily, setFontFamily] = useState('Fredoka');

  const activeCategory = BIBLE_CATEGORIES.find((c) => c.id === categoryId) || BIBLE_CATEGORIES[0];
  const activePreset = activeCategory.stories.find((s) => s.id === storyId) || activeCategory.stories[0];

  const bgClasses: Record<string, string> = {
    vanilla: 'bg-[#FFFDF7] text-amber-950 border-amber-200',
    mint: 'bg-[#F0FDF4] text-emerald-950 border-emerald-200',
    blush: 'bg-[#FFF1F2] text-rose-950 border-rose-200',
    lavender: 'bg-[#FAF5FF] text-purple-950 border-purple-200',
    sky: 'bg-[#F0F9FF] text-sky-950 border-sky-200',
  };

  const fontClasses: Record<string, string> = {
    Fredoka: 'font-fredoka',
    Nunito: 'font-sans',
    Comic: 'font-comic',
  };

  const handleSelectCategory = (cid: string) => {
    setCategoryId(cid);
    const cat = BIBLE_CATEGORIES.find((c) => c.id === cid);
    if (cat && cat.stories.length > 0) {
      setStoryId(cat.stories[0].id);
      setCustomTopic('');
    }
  };

  const handleGenerate = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setStepMessage('Crafting 12 gentle children\'s Bible chapters with Scripture & bedtime prayer...');

    try {
      const res = await fetch('/api/generate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          childName,
          authorName,
          targetAge,
          categoryId,
          storyId,
          customTopic,
          artStyle
        }),
      });

      const data = await res.json();
      if (data.success && data.story) {
        setStory(data.story);
        setCurrentPage(0);
      } else {
        alert('Could not generate Bible storybook: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error contacting Bible story studio: ' + err.message);
    } finally {
      setLoading(false);
      setStepMessage('');
    }
  };

  const handleGenerateImage = async () => {
    if (!story) return;
    const page = story.pages[currentPage];
    if (!page) return;

    setGeneratingImage(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: page.illustrationPrompt,
          style: story.artStyle || artStyle,
          characterWardrobeAnchor: story.characterWardrobeAnchor || '',
          pageId: `${story.id}_p${page.pageNumber}`
        }),
      });

      const data = await res.json();
      if (res.status === 429 || data.isQuotaExceeded || data.error === 'daily_quota_exceeded') {
        setQuotaModalOpen(true);
      } else if (data.success && data.imageUrl) {
        const updatedPages = [...story.pages];
        updatedPages[currentPage] = { ...updatedPages[currentPage], imageUrl: data.imageUrl };
        setStory({ ...story, pages: updatedPages });
      } else {
        alert('Failed to generate illustration: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error contacting art studio: ' + err.message);
    } finally {
      setGeneratingImage(false);
    }
  };

  const handlePaintCustomImage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!imagePrompt.trim()) return;
    setPaintingStandalone(true);
    try {
      const res = await fetch('/api/generate-image', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          prompt: imagePrompt,
          style: artStyle,
          pageId: `bible_custom_${Date.now()}`
        }),
      });
      const data = await res.json();
      if (res.status === 429 || data.isQuotaExceeded || data.error === 'daily_quota_exceeded') {
        setQuotaModalOpen(true);
      } else if (data.success && data.imageUrl) {
        setStandaloneImages((prev) => [
          { url: data.imageUrl, prompt: imagePrompt, id: `img_${Date.now()}` },
          ...prev
        ]);
      } else {
        alert('Failed to paint scene: ' + (data.error || 'Unknown error'));
      }
    } catch (err: any) {
      alert('Error: ' + err.message);
    } finally {
      setPaintingStandalone(false);
    }
  };

  const handleCopyStoryText = () => {
    if (!story) return;
    const text =
      `${story.title}\n${story.scriptureRef} • Written by ${story.authorName} • Dedicated to ${story.childName}\n\n` +
      `Memory Verse: ${story.memoryVerse}\n\n` +
      story.pages.map((p) => `Chapter ${p.pageNumber}: ${p.chapterTitle}\n${p.narrativeText}\n`).join('\n') +
      `\nBedtime Prayer:\n${story.bedtimePrayer}\n\nFamily Talk:\n` +
      story.discussionQuestions.map((q, i) => `${i + 1}. ${q}`).join('\n');

    navigator.clipboard.writeText(text);
    setCopiedText(true);
    setTimeout(() => setCopiedText(false), 2500);
  };

  const handleDownloadArtAlbum = () => {
    const imgs = story
      ? story.pages.filter((p) => p.imageUrl).map((p) => ({
          url: p.imageUrl!,
          title: `Chapter ${p.pageNumber}: ${p.chapterTitle}`,
          prompt: p.illustrationPrompt
        }))
      : standaloneImages;

    if (imgs.length === 0) {
      alert('Paint at least one Bible scene illustration first!');
      return;
    }
    generateBibleArtAlbumPdf(story ? story.title : 'Bible Art Collection', imgs);
  };

  return (
    <div className="max-w-6xl mx-auto px-4">
      {/* 3 Studio Modes Switcher */}
      <div className="flex flex-wrap items-center justify-center gap-2 mb-8">
        <button
          onClick={() => setStudioMode('full')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'full'
              ? 'bg-amber-500 text-white shadow-lg shadow-amber-500/25'
              : 'bg-white text-amber-950 border border-amber-200 hover:bg-amber-50'
          }`}
        >
          <BookOpen className="w-4 h-4" />
          <span>1. Full 32-Page Bible Book</span>
        </button>

        <button
          onClick={() => setStudioMode('images')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'images'
              ? 'bg-orange-500 text-white shadow-lg shadow-orange-500/25'
              : 'bg-white text-amber-950 border border-amber-200 hover:bg-orange-50'
          }`}
        >
          <Paintbrush className="w-4 h-4" />
          <span>2. Magic Bible Canvas (Art Only)</span>
        </button>

        <button
          onClick={() => setStudioMode('story')}
          className={`px-5 py-3 rounded-2xl font-extrabold text-xs sm:text-sm flex items-center gap-2 transition-all cursor-pointer ${
            studioMode === 'story'
              ? 'bg-emerald-600 text-white shadow-lg shadow-emerald-500/25'
              : 'bg-white text-amber-950 border border-amber-200 hover:bg-emerald-50'
          }`}
        >
          <FileText className="w-4 h-4" />
          <span>3. Pure Text Bedtime Reader (Save Tokens)</span>
        </button>
      </div>

      {/* MODE 2: MAGIC BIBLE CANVAS */}
      {studioMode === 'images' ? (
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-amber-200 shadow-xl shadow-amber-900/5">
          <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
            <div>
              <h3 className="text-2xl font-black font-fredoka text-amber-950">
                Magic Bible Art Canvas
              </h3>
              <p className="text-xs sm:text-sm text-amber-900/70">
                Illustrate any Scripture scene for Sunday school, homeschool crafts, or family storybooks.
              </p>
            </div>
            {standaloneImages.length > 0 && (
              <button
                onClick={handleDownloadArtAlbum}
                className="px-4 py-2.5 rounded-xl bg-stone-900 hover:bg-black text-white text-xs font-extrabold flex items-center gap-2 cursor-pointer"
              >
                <Download className="w-4 h-4" /> Export {standaloneImages.length} Scene(s) as Art PDF
              </button>
            )}
          </div>

          <form onSubmit={handlePaintCustomImage} className="space-y-5">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              {ART_STYLES.map((st) => (
                <button
                  type="button"
                  key={st.id}
                  onClick={() => setArtStyle(st.id)}
                  className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                    artStyle === st.id
                      ? 'border-amber-500 bg-amber-50 ring-2 ring-amber-300'
                      : 'border-amber-200/70 hover:bg-amber-50/40'
                  }`}
                >
                  <div className="font-bold text-sm text-amber-950">{st.name}</div>
                  <div className="text-xs text-amber-800/70 mt-0.5">{st.desc}</div>
                </button>
              ))}
            </div>

            <div>
              <label className="block text-xs font-extrabold uppercase tracking-wider text-amber-900 mb-2">
                Bible Scene Illustration Prompt
              </label>
              <textarea
                rows={3}
                value={imagePrompt}
                onChange={(e) => setImagePrompt(e.target.value)}
                className="w-full p-4 rounded-2xl border border-amber-200 bg-amber-50/30 text-sm font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={paintingStandalone}
              className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm flex items-center gap-2 shadow-lg cursor-pointer disabled:opacity-50"
            >
              {paintingStandalone ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paintbrush className="w-4 h-4" />}
              <span>{paintingStandalone ? 'Painting Bible Scene...' : 'Paint Bible Illustration'}</span>
            </button>
          </form>

          {standaloneImages.length > 0 && (
            <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
              {standaloneImages.map((img) => (
                <div key={img.id} className="rounded-3xl border border-amber-200 bg-[#FFFDF7] p-4 shadow-sm">
                  <img src={img.url} alt={img.prompt} className="w-full aspect-square object-cover rounded-2xl" />
                  <p className="text-xs text-amber-900/80 mt-3">{img.prompt}</p>
                </div>
              ))}
            </div>
          )}
        </div>
      ) : !story ? (
        /* STORY CREATOR FORM */
        <div className="bg-white/95 rounded-3xl p-6 sm:p-8 border border-amber-200/80 shadow-xl shadow-amber-900/5">
          <form onSubmit={handleGenerate} className="space-y-6">
            {/* Personalization */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-bold text-amber-900 mb-1.5 flex items-center gap-1.5">
                  <Heart className="w-4 h-4 text-rose-500" /> Dedicated To (Child's Name)
                </label>
                <input
                  type="text"
                  value={childName}
                  onChange={(e) => setChildName(e.target.value)}
                  placeholder="e.g. Maya, Noah, Hannah"
                  className="w-full px-4 py-3 rounded-2xl border border-amber-200 bg-amber-50/40 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>

              <div>
                <label className="block text-sm font-bold text-amber-900 mb-1.5 flex items-center gap-1.5">
                  <User className="w-4 h-4 text-amber-600" /> Author Name (Parent, Grandparent, or Child)
                </label>
                <input
                  type="text"
                  value={authorName}
                  onChange={(e) => setAuthorName(e.target.value)}
                  placeholder="e.g. Mom & Dad, Nana, or Child's Name"
                  className="w-full px-4 py-3 rounded-2xl border border-amber-200 bg-amber-50/40 text-sm font-bold focus:outline-none focus:ring-2 focus:ring-amber-400"
                />
              </div>
            </div>

            {/* Target Age Tier */}
            <div>
              <label className="block text-sm font-bold text-amber-900 mb-2">
                Target Age Audience
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {[
                  { id: '3-5', label: 'Ages 3–5 • Little Lambs', desc: 'Gentle soothing rhymes, zero scary scenes' },
                  { id: '4-8', label: 'Ages 4–8 • Young Explorers', desc: 'Engaging faith adventures + memory verse' },
                  { id: '9-12', label: 'Ages 9–12 • Faith Builders', desc: 'Vivid Scripture arcs + deeper life lessons' }
                ].map((tier) => (
                  <button
                    type="button"
                    key={tier.id}
                    onClick={() => setTargetAge(tier.id as any)}
                    className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                      targetAge === tier.id
                        ? 'border-amber-500 bg-amber-50 shadow-sm ring-2 ring-amber-400/50'
                        : 'border-amber-200/70 bg-white hover:bg-amber-50/40'
                    }`}
                  >
                    <div className="font-bold text-sm text-amber-950">{tier.label}</div>
                    <div className="text-xs text-amber-800/70 mt-0.5">{tier.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Bible Category Tabs */}
            <div>
              <label className="block text-sm font-bold text-amber-900 mb-2">
                Choose a Bible Category
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-2.5">
                {BIBLE_CATEGORIES.map((cat) => (
                  <button
                    type="button"
                    key={cat.id}
                    onClick={() => handleSelectCategory(cat.id)}
                    className={`p-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      categoryId === cat.id
                        ? 'border-amber-500 bg-amber-50 shadow-sm ring-2 ring-amber-400/50'
                        : 'border-amber-200/70 bg-white hover:bg-amber-50/40'
                    }`}
                  >
                    <div className="text-xl mb-1">{cat.emoji}</div>
                    <div className="font-extrabold text-xs text-amber-950 leading-snug">{cat.label}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Pick Specific Bible Story */}
            <div>
              <label className="block text-sm font-bold text-amber-900 mb-2">
                Select Classic Bible Story ({activeCategory.emoji} {activeCategory.label})
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5">
                {activeCategory.stories.map((st) => {
                  const active = storyId === st.id && !customTopic;
                  return (
                    <button
                      type="button"
                      key={st.id}
                      onClick={() => {
                        setStoryId(st.id);
                        setCustomTopic('');
                      }}
                      className={`p-3.5 rounded-2xl border text-left transition-all cursor-pointer ${
                        active
                          ? 'border-amber-500 bg-amber-500 text-white shadow-md'
                          : 'border-amber-200 bg-amber-50/30 text-amber-950 hover:bg-amber-100/60'
                      }`}
                    >
                      <div className="font-extrabold text-sm">{st.title}</div>
                      <div className={`text-[11px] mt-0.5 ${active ? 'text-amber-100' : 'text-amber-700'}`}>
                        {st.scriptureRef} • {st.moralHeart}
                      </div>
                    </button>
                  );
                })}
              </div>

              <input
                type="text"
                value={customTopic}
                onChange={(e) => setCustomTopic(e.target.value)}
                placeholder="Or enter ANY custom Bible story or passage (e.g., Ruth & Naomi, Paul & Silas, Elijah on Mt. Carmel)..."
                className="mt-3 w-full px-4 py-3 rounded-2xl border border-amber-200 bg-amber-50/30 text-xs sm:text-sm font-semibold focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            {/* Art Style Selector */}
            <div>
              <label className="block text-sm font-bold text-amber-900 mb-2 flex items-center gap-1.5">
                <Paintbrush className="w-4 h-4 text-amber-600" /> Storybook Illustration Style
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {ART_STYLES.map((st) => (
                  <button
                    type="button"
                    key={st.id}
                    onClick={() => setArtStyle(st.id)}
                    className={`p-4 rounded-2xl border text-left transition-all cursor-pointer ${
                      artStyle === st.id
                        ? 'border-amber-500 bg-amber-50 shadow-md ring-2 ring-amber-400/50'
                        : 'border-amber-200/70 bg-white hover:bg-amber-50/50'
                    }`}
                  >
                    <div className="font-bold text-sm text-amber-950">{st.name}</div>
                    <div className="text-xs text-amber-800/70 mt-1">{st.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Submit Button */}
            <div className="pt-2">
              <button
                type="submit"
                disabled={loading}
                className="w-full py-4 px-8 rounded-2xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-black text-base sm:text-lg flex items-center justify-center gap-2.5 shadow-xl shadow-orange-500/25 transition-all cursor-pointer disabled:opacity-60"
              >
                {loading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    <span>{stepMessage || 'Creating 12 Bible Chapters...'}</span>
                  </>
                ) : studioMode === 'story' ? (
                  <>
                    <FileText className="w-5 h-5" />
                    <span>Generate Bedtime Bible Story (Text Only)</span>
                  </>
                ) : (
                  <>
                    <BookOpen className="w-5 h-5" />
                    <span>Create Complete 32-Page Bible Storybook</span>
                  </>
                )}
              </button>
            </div>
          </form>
        </div>
      ) : (
        /* INTERACTIVE BIBLE STORYBOOK READER */
        <div className="space-y-6">
          {/* Top Reader Bar */}
          <div className="bg-white/95 border border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-wrap items-center justify-between gap-4 shadow-sm">
            <div className="flex items-center gap-4 flex-wrap">
              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase text-amber-800 flex items-center gap-1">
                  <Palette className="w-3.5 h-3.5" /> Theme:
                </span>
                {(['vanilla', 'mint', 'blush', 'lavender', 'sky'] as const).map((color) => (
                  <button
                    key={color}
                    onClick={() => setBgTheme(color)}
                    className={`w-6 h-6 rounded-full border-2 cursor-pointer ${
                      color === 'vanilla' ? 'bg-[#FFFDF7]' :
                      color === 'mint' ? 'bg-[#F0FDF4]' :
                      color === 'blush' ? 'bg-[#FFF1F2]' :
                      color === 'lavender' ? 'bg-[#FAF5FF]' : 'bg-[#F0F9FF]'
                    } ${bgTheme === color ? 'border-amber-600 scale-110' : 'border-gray-200'}`}
                  />
                ))}
              </div>

              <div className="flex items-center gap-1.5">
                <span className="text-xs font-bold uppercase text-amber-800 flex items-center gap-1">
                  <Type className="w-3.5 h-3.5" /> Font:
                </span>
                {(['Fredoka', 'Nunito', 'Comic'] as const).map((f) => (
                  <button
                    key={f}
                    onClick={() => setFontFamily(f)}
                    className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer ${
                      fontFamily === f ? 'bg-amber-500 text-white' : 'bg-amber-100/70 text-amber-900'
                    }`}
                  >
                    {f}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-2 flex-wrap">
              <button
                onClick={() => generateBible32PageEbook(story)}
                className="px-4 py-2 rounded-xl bg-gradient-to-r from-orange-500 to-amber-500 hover:from-orange-600 hover:to-amber-600 text-white text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <Download className="w-3.5 h-3.5" />
                <span>32-Page KDP PDF</span>
              </button>

              <a
                href="#pricing"
                className="px-3.5 py-2 rounded-xl bg-stone-900 hover:bg-black text-amber-300 text-xs font-extrabold flex items-center gap-1.5 shadow-md cursor-pointer"
              >
                <span>📦 Order Printed Book</span>
              </a>

              <button
                onClick={() => generateBibleReaderPdf(story)}
                className="px-3 py-2 rounded-xl bg-amber-100/80 hover:bg-amber-200/80 text-amber-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <FileText className="w-3.5 h-3.5 text-amber-700" />
                <span>Text PDF</span>
              </button>

              <button
                onClick={handleDownloadArtAlbum}
                className="px-3 py-2 rounded-xl bg-amber-100/80 hover:bg-amber-200/80 text-amber-950 text-xs font-bold flex items-center gap-1.5 cursor-pointer"
              >
                <Paintbrush className="w-3.5 h-3.5 text-amber-700" />
                <span>Art PDF</span>
              </button>

              <button
                onClick={handleCopyStoryText}
                className="px-3 py-2 rounded-xl border border-amber-200 bg-white hover:bg-amber-50 text-amber-900 text-xs font-bold flex items-center gap-1 cursor-pointer"
              >
                {copiedText ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5 text-amber-600" />}
                <span>{copiedText ? 'Copied!' : 'Copy'}</span>
              </button>

              <button
                onClick={() => setStory(null)}
                className="text-xs font-bold text-amber-700 hover:text-amber-950 underline ml-1 cursor-pointer"
              >
                + New Story
              </button>
            </div>
          </div>

          {/* Scripture Memory Verse Banner */}
          <div className="bg-amber-50 border border-amber-200 rounded-3xl p-4 sm:p-5 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3">
            <div>
              <div className="text-xs font-extrabold uppercase tracking-wider text-amber-700">
                📖 {story.scriptureRef} • Memory Bible Verse for {story.childName}
              </div>
              <div className="text-sm sm:text-base font-bold text-amber-950 italic mt-0.5">
                "{story.memoryVerse}"
              </div>
            </div>
            <span className="text-[11px] font-bold px-3 py-1 rounded-full bg-white border border-amber-200 text-amber-800 shrink-0">
              Ages {story.targetAge}
            </span>
          </div>

          {/* Locked Character & Ancient Biblical Wardrobe Prompt Node (Applied to All 12 Chapters & Every Re-paint) */}
          <div className="bg-white/95 border border-amber-200 rounded-3xl p-4 sm:p-5 shadow-xs">
            <div className="flex flex-wrap items-center justify-between gap-2 mb-2">
              <label className="text-xs font-extrabold uppercase tracking-wider text-amber-900 flex items-center gap-1.5">
                <span>👘 Locked Character & Ancient Biblical Wardrobe Prompt Node</span>
              </label>
              <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 rounded-full">
                🔒 Auto-applied to all 12 pages & Re-paints
              </span>
            </div>
            <textarea
              rows={2}
              value={story.characterWardrobeAnchor || ''}
              onChange={(e) => setStory({ ...story, characterWardrobeAnchor: e.target.value })}
              className="w-full p-3 rounded-2xl border border-amber-200 bg-amber-50/40 text-xs text-amber-950 font-medium focus:outline-none focus:ring-2 focus:ring-amber-400"
              placeholder="Describe the exact ancient tunic cut, twisted brown rope waist cord, hair & eye color to keep identical on every page..."
            />
          </div>

          {/* Story Spread */}
          {(() => {
            const page = story.pages[currentPage];
            if (!page) return null;
            return (
              <div className={`rounded-3xl p-6 sm:p-10 border-2 shadow-xl transition-colors ${bgClasses[bgTheme]} ${fontClasses[fontFamily]}`}>
                <div className="text-center mb-6">
                  <div className="text-xs font-extrabold uppercase tracking-widest opacity-60">
                    {story.title} • Chapter {page.pageNumber} of {story.pages.length}
                  </div>
                  <h3 className="text-2xl sm:text-3xl font-extrabold mt-1">
                    {page.chapterTitle}
                  </h3>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
                  {/* Left: Illustration Frame with Floating Bottom-Right Re-paint Button */}
                  <div className="rounded-3xl overflow-hidden border-2 border-amber-300/70 bg-white/80 aspect-square flex flex-col items-center justify-center relative shadow-md group">
                    {page.imageUrl ? (
                      <>
                        <img src={page.imageUrl} alt={page.chapterTitle} className="w-full h-full object-cover" />

                        {/* Bottom-Left: Select as Full-Bleed Book Cover Background */}
                        <button
                          type="button"
                          onClick={() => setStory({ ...story, coverImageUrl: page.imageUrl })}
                          className={`absolute bottom-3 left-3 px-3 py-2 rounded-xl text-xs font-extrabold flex items-center gap-1.5 shadow-lg backdrop-blur-xs transition-all cursor-pointer ${
                            (story.coverImageUrl || story.pages.find((p) => p.imageUrl)?.imageUrl) === page.imageUrl
                              ? 'bg-amber-500 text-white'
                              : 'bg-white/90 hover:bg-white text-amber-950'
                          }`}
                          title="Use this illustration as the full-bleed background for the PDF Book Cover"
                        >
                          <Star className="w-3.5 h-3.5 fill-current" />
                          <span>
                            {(story.coverImageUrl || story.pages.find((p) => p.imageUrl)?.imageUrl) === page.imageUrl
                              ? 'Book Cover'
                              : 'Set as Cover'}
                          </span>
                        </button>

                        {/* Bottom-Right: Exact bibyApp-style Floating Dark Re-paint Button */}
                        <button
                          type="button"
                          onClick={handleGenerateImage}
                          disabled={generatingImage}
                          className="absolute bottom-3 right-3 px-4 py-2 rounded-xl bg-stone-900/90 hover:bg-black text-white text-xs font-extrabold flex items-center gap-1.5 shadow-lg backdrop-blur-xs transition-all cursor-pointer disabled:opacity-60"
                          title="Generate a fresh new version of this illustration"
                        >
                          {generatingImage ? (
                            <Loader2 className="w-3.5 h-3.5 animate-spin" />
                          ) : (
                            <Wand2 className="w-3.5 h-3.5" />
                          )}
                          <span>{generatingImage ? 'Painting...' : 'Re-paint'}</span>
                        </button>
                      </>
                    ) : (
                      <div className="p-6 text-center max-w-xs">
                        <ImageIcon className="w-12 h-12 mx-auto opacity-30 mb-3" />
                        <p className="text-xs opacity-70 mb-4">{page.illustrationPrompt}</p>
                        <button
                          onClick={handleGenerateImage}
                          disabled={generatingImage}
                          className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs flex items-center gap-2 mx-auto shadow-md cursor-pointer disabled:opacity-50"
                        >
                          {generatingImage ? <Loader2 className="w-4 h-4 animate-spin" /> : <Paintbrush className="w-4 h-4" />}
                          <span>{generatingImage ? 'Painting Scene...' : 'Paint Chapter Illustration'}</span>
                        </button>
                      </div>
                    )}
                  </div>

                  {/* Right: 2-Line Narrative Text + Prayer */}
                  <div className="space-y-6">
                    <div className="text-xl sm:text-2xl leading-relaxed font-semibold whitespace-pre-line">
                      {page.narrativeText}
                    </div>

                    {/* Bedtime Prayer & Talk Box */}
                    <div className="rounded-2xl bg-white/75 border border-black/10 p-4 space-y-2">
                      <div className="text-xs font-extrabold uppercase tracking-wider text-amber-800">
                        🙏 Tonight's Bedtime Prayer
                      </div>
                      <p className="text-xs sm:text-sm italic opacity-90">{story.bedtimePrayer}</p>
                    </div>
                  </div>
                </div>

                {/* Prev / Next Navigation */}
                <div className="flex items-center justify-between pt-6 border-t border-black/10 mt-8">
                  <button
                    disabled={currentPage === 0}
                    onClick={() => setCurrentPage((p) => Math.max(0, p - 1))}
                    className="px-5 py-3 rounded-2xl bg-black/10 hover:bg-black/15 font-bold text-sm flex items-center gap-2 disabled:opacity-30 cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" /> Previous Chapter
                  </button>

                  <div className="hidden sm:flex items-center gap-1.5">
                    {story.pages.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentPage(idx)}
                        className={`w-2.5 h-2.5 rounded-full transition-all cursor-pointer ${
                          currentPage === idx ? 'bg-amber-600 scale-125' : 'bg-black/20 hover:bg-black/40'
                        }`}
                        title={`Chapter ${idx + 1}`}
                      />
                    ))}
                  </div>

                  <button
                    disabled={currentPage === story.pages.length - 1}
                    onClick={() => setCurrentPage((p) => Math.min(story.pages.length - 1, p + 1))}
                    className="px-5 py-3 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm flex items-center gap-2 disabled:opacity-30 shadow-md cursor-pointer"
                  >
                    Next Chapter <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>
            );
          })()}
        </div>
      )}

      {/* Friendly Daily Free Limit Modal */}
      {quotaModalOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 backdrop-blur-sm">
          <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-amber-100 text-center">
            <button
              onClick={() => setQuotaModalOpen(false)}
              className="absolute top-4 right-4 p-2 text-stone-400 hover:text-stone-700 rounded-full hover:bg-stone-100 cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-16 h-16 mx-auto mb-4 bg-amber-100 text-amber-600 rounded-2xl flex items-center justify-center">
              <Palette className="w-8 h-8" />
            </div>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-50 text-amber-700 text-xs font-semibold uppercase tracking-wider mb-3">
              <Clock className="w-3.5 h-3.5" /> Refreshes Daily at Midnight UTC
            </div>

            <h3 className="text-2xl font-black text-stone-900 mb-2 font-fredoka">
              You've Reached Your Free Daily Studio Limit!
            </h3>

            <p className="text-stone-600 text-sm leading-relaxed mb-6">
              Your free daily illustration quota has been reached and automatically resets at midnight UTC. Your 12-chapter Bible storybook, Memory Verse, and Bedtime Prayer are completely safe!
            </p>

            <div className="flex flex-col gap-2.5">
              {story && (
                <button
                  onClick={() => {
                    generateBibleReaderPdf(story);
                    setQuotaModalOpen(false);
                  }}
                  className="w-full py-3.5 px-6 rounded-2xl bg-amber-500 hover:bg-amber-600 text-white font-bold flex items-center justify-center gap-2 shadow-lg cursor-pointer"
                >
                  <FileText className="w-5 h-5" /> Download Bedtime Bible Reader PDF (Free)
                </button>
              )}

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                <a
                  href="https://csaonlineshop.gumroad.com/l/omwhyo?wanted=true"
                  target="_blank"
                  rel="noreferrer"
                  className="gumroad-button py-3 px-4 rounded-2xl bg-stone-900 hover:bg-black text-white text-xs font-extrabold flex items-center justify-center gap-1.5 shadow-md"
                >
                  <Sparkles className="w-4 h-4 text-amber-400" /> Buy Starter Pack ($5)
                </a>

                <a
                  href="#pricing"
                  onClick={() => setQuotaModalOpen(false)}
                  className="py-3 px-4 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 text-xs font-extrabold flex items-center justify-center gap-1.5"
                >
                  <span>📋 Compare All 6 Plans</span>
                </a>
              </div>

              <button
                type="button"
                onClick={() => {
                  setQuotaModalOpen(false);
                  window.dispatchEvent(new Event('open-biby-signin'));
                }}
                className="w-full py-2.5 px-4 rounded-2xl border border-amber-300 bg-amber-50 hover:bg-amber-100 text-amber-900 text-xs font-extrabold cursor-pointer transition-colors"
              >
                🔑 Already Bought a Pass? Sign In / Enter License Key
              </button>

              <button
                onClick={() => setQuotaModalOpen(false)}
                className="w-full py-1.5 text-stone-500 hover:text-stone-800 text-xs font-semibold cursor-pointer"
              >
                Continue Reading Free Bible Story
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
