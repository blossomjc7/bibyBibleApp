/**
 * Children's Bible Story Catalog — 30+ Classic Old & New Testament Stories
 * Organized across 6 Categories with Scripture Reference, Memory Verse & Kid-Friendly Visual Anchor.
 */

export interface BibleStoryPreset {
  id: string;
  title: string;
  scriptureRef: string;
  memoryVerse: string;
  moralHeart: string;
  setting: string;
  visualAnchor: string;
}

export interface BibleCategory {
  id: string;
  label: string;
  emoji: string;
  tagline: string;
  stories: BibleStoryPreset[];
}

export const BIBLE_CATEGORIES: BibleCategory[] = [
  {
    id: "ot-courage",
    label: "Courage & Heroes (OT)",
    emoji: "🛡️",
    tagline: "David & Goliath, Daniel in the Lions' Den, Queen Esther, Joshua & Gideon",
    stories: [
      {
        id: "david-goliath",
        title: "David & Goliath",
        scriptureRef: "1 Samuel 17",
        memoryVerse: "When I am afraid, I put my trust in You. — Psalm 56:3",
        moralHeart: "Courage & Trusting God",
        setting: "Sunlit Valley of Elah with rolling green hills and a clear sparkling brook",
        visualAnchor: "young shepherd boy David with curly brown hair, warm gentle smile, simple cream linen tunic and woven leather sling, carrying five smooth river pebbles"
      },
      {
        id: "daniel-lions",
        title: "Daniel in the Lions' Den",
        scriptureRef: "Daniel 6",
        memoryVerse: "My God sent His angel, and He shut the mouths of the lions. — Daniel 6:22",
        moralHeart: "Faithful Prayer & God's Protection",
        setting: "Peaceful golden-lit stone chamber in Babylon with gentle sleeping lions and glowing angelic light",
        visualAnchor: "kind faithful Daniel in a royal blue and gold robe praying peacefully with gentle eyes surrounded by calm sleepy golden lions"
      },
      {
        id: "fiery-furnace",
        title: "Shadrach, Meshach & Abednego",
        scriptureRef: "Daniel 3",
        memoryVerse: "The Lord is with me; I will not be afraid. — Psalm 118:6",
        moralHeart: "Standing Firm with God",
        setting: "Ancient Babylon golden courtyard with soft shimmering miraculous protective light",
        visualAnchor: "three brave cheerful young friends in colorful ancient woven tunics standing peacefully together surrounded by warm golden heavenly light"
      },
      {
        id: "queen-esther",
        title: "Queen Esther's Bravery",
        scriptureRef: "Esther 4–7",
        memoryVerse: "Perhaps you have come to your royal position for such a time as this. — Esther 4:14",
        moralHeart: "Bravery & Speaking Up for Others",
        setting: "Sunlit Persian palace garden with blooming rose arches and marble pillars",
        visualAnchor: "graceful young Queen Esther with kind expressive eyes, delicate golden crown, and soft pastel royal shawl"
      },
      {
        id: "joshua-jericho",
        title: "Joshua & the Walls of Jericho",
        scriptureRef: "Joshua 6",
        memoryVerse: "Be strong and courageous. Do not be afraid, for the Lord your God is with you. — Joshua 1:9",
        moralHeart: "Obedience & Joyful Faith",
        setting: "Warm sunlit desert plains outside the tall stone city of Jericho under bright blue skies",
        visualAnchor: "courageous leader Joshua wearing a warm sand-colored cloak holding a joyful curved ram's horn trumpet"
      },
      {
        id: "gideon-torches",
        title: "Gideon & the Glowing Torches",
        scriptureRef: "Judges 7",
        memoryVerse: "The Lord is my light and my salvation. — Psalm 27:1",
        moralHeart: "God Uses Small Things",
        setting: "Starry evening hillside lit by hundreds of warm glowing clay lanterns",
        visualAnchor: "humble young Gideon smiling warmly holding a clay jar glowing with gentle golden lantern light under starry skies"
      }
    ]
  },
  {
    id: "ot-miracles",
    label: "Faith, Miracles & Journeys (OT)",
    emoji: "🌈",
    tagline: "Joseph in Egypt, Noah's Ark, Moses & the Red Sea, Jonah & Creation",
    stories: [
      {
        id: "joseph-egypt",
        title: "Joseph in Egypt & the Colorful Coat",
        scriptureRef: "Genesis 37–45",
        memoryVerse: "God was with him and rescued him from all his troubles. — Acts 7:9–10",
        moralHeart: "Forgiveness & God's Good Plan",
        setting: "Golden sunlit lands of Canaan and Egypt with palm trees, grain storehouses, and gentle rivers",
        visualAnchor: "young Joseph with a joyful warm smile wearing a vibrant multicolored striped woven coat"
      },
      {
        id: "noahs-ark",
        title: "Noah's Ark & the Big Rainbow",
        scriptureRef: "Genesis 6–9",
        memoryVerse: "I have set My rainbow in the clouds as a sign of My promise. — Genesis 9:13",
        moralHeart: "Obedience & God's Promises",
        setting: "A cozy grand wooden ark floating on gentle calm waters beneath a brilliant glowing rainbow",
        visualAnchor: "kind grandfatherly Noah with a fluffy white beard, warm woven tunic, smiling beside pairs of adorable friendly animals like giraffes, elephants, and doves"
      },
      {
        id: "moses-red-sea",
        title: "Moses & the Parting of the Red Sea",
        scriptureRef: "Exodus 14",
        memoryVerse: "Stand firm and you will see the deliverance the Lord will bring you. — Exodus 14:13",
        moralHeart: "Trusting God When Things Look Impossible",
        setting: "Sparkling turquoise sea parted into gentle towering crystalline waves revealing a dry sandy path",
        visualAnchor: "gentle wise Moses in a warm desert cloak holding a wooden shepherd's staff under a sunlit sky"
      },
      {
        id: "baby-moses",
        title: "Baby Moses in the Woven Basket",
        scriptureRef: "Exodus 2",
        memoryVerse: "He will command His angels concerning you to guard you in all your ways. — Psalm 91:11",
        moralHeart: "God Watches Over Little Ones",
        setting: "Calm sunlit Nile riverbank lined with soft green reeds, lotus flowers, and dragonflies",
        visualAnchor: "peaceful smiling baby Moses tucked snugly inside a cozy woven reed basket floating safely among green river reeds while big sister Miriam watches lovingly"
      },
      {
        id: "jonah-fish",
        title: "Jonah & the Big Friendly Fish",
        scriptureRef: "Jonah 1–3",
        memoryVerse: "In my distress I called to the Lord, and He answered me. — Jonah 2:2",
        moralHeart: "Second Chances & Listening to God",
        setting: "Sparkling blue sea with a giant gentle smiling whale-fish swimming toward a sunny sandy shore",
        visualAnchor: "Jonah in a simple traveler's tunic praying with a grateful smile beside a giant friendly round-eyed ocean fish"
      },
      {
        id: "creation-7-days",
        title: "Creation: 7 Days of Wonder",
        scriptureRef: "Genesis 1–2",
        memoryVerse: "In the beginning God created the heavens and the earth. — Genesis 1:1",
        moralHeart: "Wonder & Gratitude for God's World",
        setting: "Radiant sunlit garden bursting with swirling stars, bright sun, sparkling oceans, blooming flowers, and joyful baby animals",
        visualAnchor: "a glowing golden storybook landscape filled with gentle baby lions, butterflies, rainbows, and sparkling stars celebrating Creation"
      }
    ]
  },
  {
    id: "nt-jesus",
    label: "Life & Miracles of Jesus (NT)",
    emoji: "⭐",
    tagline: "Birth of Jesus, Calming the Storm, Feeding 5,000, Zacchaeus & Little Children",
    stories: [
      {
        id: "birth-of-jesus",
        title: "The Birth of Jesus (The First Christmas)",
        scriptureRef: "Luke 2",
        memoryVerse: "Today in the town of David a Savior has been born to you. — Luke 2:11",
        moralHeart: "God's Greatest Gift of Love",
        setting: "Cozy glowing Bethlehem stable under a brilliant radiant star with soft lambs and twinkling skies",
        visualAnchor: "peaceful newborn Baby Jesus wrapped snugly in soft cream cloth resting in a wooden manger with gentle Mary, Joseph, and fluffy little sheep"
      },
      {
        id: "jesus-calms-storm",
        title: "Jesus Calms the Stormy Sea",
        scriptureRef: "Mark 4:35–41",
        memoryVerse: "Even the wind and the waves obey Him! — Mark 4:41",
        moralHeart: "Peace Over Fear",
        setting: "Wooden fishing boat on the Sea of Galilee as swirling waves turn into a calm golden mirror beneath peaceful skies",
        visualAnchor: "warm compassionate Jesus in a clean white robe and soft blue sash standing peacefully on a wooden boat calming the sparkling waters"
      },
      {
        id: "feeding-5000",
        title: "The Boy Who Shared 5 Loaves & 2 Fish",
        scriptureRef: "John 6:1–14",
        memoryVerse: "God loves a cheerful giver. — 2 Corinthians 9:7",
        moralHeart: "Generosity & Sharing",
        setting: "Sunny green hillside overlooking the Sea of Galilee dotted with cheerful families picnicking",
        visualAnchor: "smiling little boy offering a woven basket holding five golden bread loaves and two silver fish to kind compassionate Jesus"
      },
      {
        id: "zacchaeus-tree",
        title: "Zacchaeus in the Sycamore Tree",
        scriptureRef: "Luke 19:1–10",
        memoryVerse: "For the Son of Man came to seek and to save the lost. — Luke 19:10",
        moralHeart: "Kindness & A Changed Heart",
        setting: "Sunny Jericho village street shaded by a grand leafy sycamore tree",
        visualAnchor: "small cheerful Zacchaeus perched happily on a leafy sycamore branch waving down to kind smiling Jesus below"
      },
      {
        id: "jesus-children",
        title: "Jesus Blesses the Little Children",
        scriptureRef: "Mark 10:13–16",
        memoryVerse: "Let the little children come to Me, for the kingdom of God belongs to such as these. — Mark 10:14",
        moralHeart: "Every Child is Treasured by God",
        setting: "Warm sunlit olive grove filled with wildflowers and laughing children",
        visualAnchor: "warm smiling Jesus sitting gently on a mossy stone surrounded by joyful children holding wildflowers"
      }
    ]
  },
  {
    id: "nt-parables",
    label: "Parables Jesus Told",
    emoji: "🐑",
    tagline: "The Good Samaritan, Lost Sheep, Prodigal Son, Wise Builder & Mustard Seed",
    stories: [
      {
        id: "good-samaritan",
        title: "The Good Samaritan",
        scriptureRef: "Luke 10:25–37",
        memoryVerse: "Love your neighbor as yourself. — Mark 12:31",
        moralHeart: "Compassion & Helping Anyone in Need",
        setting: "Warm winding dusty hillside road between Jerusalem and Jericho with a friendly little donkey",
        visualAnchor: "kind caring traveler in a warm striped tunic gently helping a neighbor beside a sweet little gray donkey"
      },
      {
        id: "lost-sheep",
        title: "The Parable of the Lost Sheep",
        scriptureRef: "Luke 15:3–7",
        memoryVerse: "The Lord is my shepherd, I lack nothing. — Psalm 23:1",
        moralHeart: "God Never Stops Loving & Finding Us",
        setting: "Rolling emerald meadows dotted with wildflowers at golden sunset",
        visualAnchor: "gentle loving shepherd smiling joyfully carrying one tiny fluffy white lamb safely on his shoulders"
      },
      {
        id: "wise-builder",
        title: "The Wise Builder on the Solid Rock",
        scriptureRef: "Matthew 7:24–27",
        memoryVerse: "The Lord is my rock, my fortress and my deliverer. — Psalm 18:2",
        moralHeart: "Building Life on God's Truth",
        setting: "Cozy stone cottage standing bright and steady on a high sunlit rocky cliff beside a sparkling stream",
        visualAnchor: "cheerful wise builder smiling proudly outside a cozy sturdy stone cottage perched safely on solid rock as a rainbow appears"
      },
      {
        id: "mustard-seed",
        title: "The Tiny Mustard Seed",
        scriptureRef: "Matthew 13:31–32",
        memoryVerse: "If you have faith as small as a mustard seed, nothing will be impossible. — Matthew 17:20",
        moralHeart: "Little Faith Grows Big",
        setting: "Vibrant sunlit garden where a tiny golden seed sprouts into a grand shady tree full of singing birds",
        visualAnchor: "curious smiling child holding a tiny golden seed beside a huge blooming garden tree full of cheerful little bluebirds"
      },
      {
        id: "prodigal-son",
        title: "The Loving Father's Welcome Home",
        scriptureRef: "Luke 15:11–32",
        memoryVerse: "Give thanks to the Lord, for He is good; His love endures forever. — Psalm 107:1",
        moralHeart: "Unconditional Love & Forgiveness",
        setting: "Warm sunlit country homestead with flowering hills and a festive family celebration table",
        visualAnchor: "joyful loving father running down a sunny path with open arms to give a warm welcome-home hug"
      }
    ]
  },
  {
    id: "virtues-fruits",
    label: "Fruits of the Spirit & Bedtime Peace",
    emoji: "🕊️",
    tagline: "Love, Joy, Peace, Patience, Kindness, Gratitude & Bedtime Trust",
    stories: [
      {
        id: "fruits-of-spirit",
        title: "The Garden of the Fruits of the Spirit",
        scriptureRef: "Galatians 5:22–23",
        memoryVerse: "The fruit of the Spirit is love, joy, peace, patience, kindness, goodness, faithfulness, gentleness and self-control. — Galatians 5:22–23",
        moralHeart: "Growing Kindness & Love Daily",
        setting: "Magical sunlit orchard where friendly woodland friends tend blooming fruit trees",
        visualAnchor: "sweet little lamb and cheerful dove tending a glowing sunlit orchard full of golden apples, peaches, and flowers"
      },
      {
        id: "bedtime-psalm-23",
        title: "Goodnight with the Good Shepherd (Psalm 23)",
        scriptureRef: "Psalm 23",
        memoryVerse: "In peace I will lie down and sleep, for You alone, Lord, make me dwell in safety. — Psalm 4:8",
        moralHeart: "Peaceful Sleep & God's Gentle Care",
        setting: "Quiet starlit green pasture beside still shimmering waters under a soft glowing crescent moon",
        visualAnchor: "cozy little fluffy white lamb resting peacefully in soft green grass beneath twinkling bedtime stars and gentle moonlight"
      },
      {
        id: "thankful-heart",
        title: "The Ten Friends & the Thankful Heart",
        scriptureRef: "Luke 17:11–19",
        memoryVerse: "Give thanks in all circumstances. — 1 Thessalonians 5:18",
        moralHeart: "Saying Thank You to God",
        setting: "Bright sunlit village square blooming with olive trees and golden morning light",
        visualAnchor: "joyful grateful traveler running back with a radiant smile and arms raised in happy thanksgiving"
      }
    ]
  }
];

export const ART_STYLES = [
  { id: 'pixie', name: '🧚 Whimsical Pixie', desc: 'Warm gouache, sunlit glow, storybook charm' },
  { id: 'watercolor', name: '🎨 Dreamy Watercolor', desc: 'Soft pastel washes, peaceful bedtime feel' },
  { id: '3d-digital', name: '✨ 3D Animated Film', desc: 'Vibrant, expressive cinematic storybook render' }
] as const;

export type ArtStyle = typeof ART_STYLES[number]['id'];
