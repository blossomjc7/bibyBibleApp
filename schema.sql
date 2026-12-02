-- Cloudflare D1 SQLite Schema for bibyBibleApp

CREATE TABLE IF NOT EXISTS users (
    id TEXT PRIMARY KEY,
    email TEXT UNIQUE NOT NULL,
    display_name TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bible_stories (
    id TEXT PRIMARY KEY,
    user_id TEXT REFERENCES users(id) ON DELETE CASCADE,
    title TEXT NOT NULL,
    subtitle TEXT,
    scripture_ref TEXT,
    memory_verse TEXT,
    bedtime_prayer TEXT,
    summary TEXT,
    child_name TEXT,
    author_name TEXT,
    target_age TEXT NOT NULL DEFAULT '4-8',
    category TEXT NOT NULL,
    bible_story_topic TEXT NOT NULL,
    art_style TEXT DEFAULT 'pixie',
    background_color TEXT DEFAULT 'vanilla',
    font_family TEXT DEFAULT 'Fredoka',
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS bible_pages (
    id TEXT PRIMARY KEY,
    story_id TEXT NOT NULL REFERENCES bible_stories(id) ON DELETE CASCADE,
    page_number INTEGER NOT NULL,
    chapter_title TEXT NOT NULL,
    narrative_text TEXT NOT NULL,
    illustration_prompt TEXT,
    image_url TEXT,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(story_id, page_number)
);

CREATE INDEX IF NOT EXISTS idx_bible_stories_created ON bible_stories(created_at);
CREATE INDEX IF NOT EXISTS idx_bible_pages_story_id ON bible_pages(story_id);
