/**
 * Children's Bible Story Catalog — 25+ Classic Old & New Testament Stories
 * Every story includes a STRICT Ancient Biblical Wardrobe & Character Consistency Anchor
 * (locked hair, eye color, identical tunic cut & sleeve length, twisted brown hemp rope waist cord,
 *  and ancient sandals — zero modern buckles, zippers, or backpacks).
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
        setting: "Sunlit Valley of Elah in ancient Israel with rolling green hills and a clear sparkling brook",
        visualAnchor: "young shepherd boy David with curly dark brown hair and warm dark brown eyes, wearing the EXACT same ancient knee-length short-sleeved cream woven linen tunic with a simple plain round neckline (never sleeveless, never fringed hem), tied around his waist with a single twisted brown hemp rope cord (no modern buckle belt, no backpack), small ancient leather pebble pouch at his hip and simple ancient brown sandals"
      },
      {
        id: "daniel-lions",
        title: "Daniel in the Lions' Den",
        scriptureRef: "Daniel 6",
        memoryVerse: "My God sent His angel, and He shut the mouths of the lions. — Daniel 6:22",
        moralHeart: "Faithful Prayer & God's Protection",
        setting: "Peaceful golden-lit ancient stone chamber in Babylon with gentle sleeping lions and glowing angelic light",
        visualAnchor: "kind faithful Daniel with neat dark brown hair and warm brown eyes, wearing the EXACT same ancient full-length long-sleeved royal blue woven linen robe with a simple cream woven shawl draped over one shoulder, tied at the waist with a twisted brown rope cord (no modern belt), and simple ancient sandals"
      },
      {
        id: "fiery-furnace",
        title: "Shadrach, Meshach & Abednego",
        scriptureRef: "Daniel 3",
        memoryVerse: "The Lord is with me; I will not be afraid. — Psalm 118:6",
        moralHeart: "Standing Firm with God",
        setting: "Ancient Babylon sunlit courtyard surrounded by soft shimmering miraculous golden protective light",
        visualAnchor: "three brave cheerful young Hebrew friends with dark curly hair and brown eyes, each wearing the EXACT same matching ancient knee-length short-sleeved woven linen tunics (in cream, olive, and soft ochre) tied around the waist with simple twisted brown hemp rope cords and ancient leather sandals"
      },
      {
        id: "queen-esther",
        title: "Queen Esther's Bravery",
        scriptureRef: "Esther 4–7",
        memoryVerse: "Perhaps you have come to your royal position for such a time as this. — Esther 4:14",
        moralHeart: "Bravery & Speaking Up for Others",
        setting: "Sunlit ancient Persian palace garden with blooming rose arches and warm stone pillars",
        visualAnchor: "graceful young Queen Esther with long wavy dark hair and kind dark brown eyes, wearing the EXACT same modest ancient long-sleeved cream and soft teal woven linen gown tied at the waist with a golden woven sash cord, a delicate golden headband crown, and ancient sandals"
      },
      {
        id: "joshua-jericho",
        title: "Joshua & the Walls of Jericho",
        scriptureRef: "Joshua 6",
        memoryVerse: "Be strong and courageous. Do not be afraid, for the Lord your God is with you. — Joshua 1:9",
        moralHeart: "Obedience & Joyful Faith",
        setting: "Warm sunlit ancient desert plains outside the tall stone walls of Jericho under bright blue skies",
        visualAnchor: "courageous faithful Joshua with dark brown hair, short neat beard, and warm brown eyes, wearing the EXACT same ancient knee-length short-sleeved sand-colored woven linen tunic tied at the waist with a twisted brown hemp rope cord, a plain olive woven shoulder cloak, and ancient leather sandals"
      },
      {
        id: "gideon-torches",
        title: "Gideon & the Glowing Torches",
        scriptureRef: "Judges 7",
        memoryVerse: "The Lord is my light and my salvation. — Psalm 27:1",
        moralHeart: "God Uses Small Things",
        setting: "Starry ancient Israelite hillside lit by warm glowing clay jars and torches",
        visualAnchor: "humble young Gideon with dark brown hair and warm brown eyes, wearing the EXACT same ancient knee-length short-sleeved warm tan woven linen tunic tied neatly at the waist with a twisted brown rope cord, holding an ancient clay jar glowing with soft golden light, wearing ancient sandals"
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
        setting: "Golden sunlit ancient lands of Canaan and Egypt with palm trees, woven tents, stone grain storehouses, and gentle rivers",
        visualAnchor: "young Joseph with wavy dark brown hair and warm brown eyes, wearing the EXACT same ancient long-sleeved cream woven linen tunic beneath his vibrant multicolored hand-woven striped ancient coat (warm gold, blue, terracotta, and green stripes) tied at the waist with a simple twisted brown hemp rope cord and ancient leather sandals"
      },
      {
        id: "noahs-ark",
        title: "Noah's Ark & the Big Rainbow",
        scriptureRef: "Genesis 6–9",
        memoryVerse: "I have set My rainbow in the clouds as a sign of My promise. — Genesis 9:13",
        moralHeart: "Obedience & God's Promises",
        setting: "Grand ancient hand-built wooden ark floating on calm sparkling waters beneath a radiant rainbow",
        visualAnchor: "kind grandfatherly Noah with a fluffy white beard and warm dark eyes, wearing the EXACT same ancient full-length long-sleeved warm oatmeal linen tunic tied at the waist with a thick twisted brown hemp rope cord, brown woven wool vest-cloak, and ancient sandals"
      },
      {
        id: "moses-red-sea",
        title: "Moses & the Parting of the Red Sea",
        scriptureRef: "Exodus 14",
        memoryVerse: "Stand firm and you will see the deliverance the Lord will bring you. — Exodus 14:13",
        moralHeart: "Trusting God When Things Look Impossible",
        setting: "Sparkling turquoise ancient sea parted into towering gentle waves revealing a dry sandy path",
        visualAnchor: "gentle wise Moses with silver-white beard and kind brown eyes, wearing the EXACT same ancient long-sleeved cream woven linen robe and warm terracotta woven desert cloak tied at the waist with a twisted brown rope cord, holding a simple carved wooden shepherd staff, wearing ancient sandals"
      },
      {
        id: "baby-moses",
        title: "Baby Moses in the Woven Basket",
        scriptureRef: "Exodus 2",
        memoryVerse: "He will command His angels concerning you to guard you in all your ways. — Psalm 91:11",
        moralHeart: "God Watches Over Little Ones",
        setting: "Calm sunlit ancient Nile riverbank lined with tall green papyrus reeds and blooming lotus flowers",
        visualAnchor: "peaceful smiling baby Moses wrapped snugly in a soft cream woven linen swaddle cloth inside a woven papyrus reed basket, watched lovingly by big sister Miriam wearing the EXACT same ancient short-sleeved soft blue woven linen tunic tied with a brown hemp rope cord"
      },
      {
        id: "jonah-fish",
        title: "Jonah & the Big Friendly Fish",
        scriptureRef: "Jonah 1–3",
        memoryVerse: "In my distress I called to the Lord, and He answered me. — Jonah 2:2",
        moralHeart: "Second Chances & Listening to God",
        setting: "Sparkling ancient Mediterranean sea with a giant gentle round-eyed whale-fish swimming toward a sunny sandy shore",
        visualAnchor: "Jonah with curly brown hair, short beard, and warm brown eyes, wearing the EXACT same ancient knee-length short-sleeved cream woven linen tunic tied at the waist with a twisted brown hemp rope cord and simple ancient sandals"
      },
      {
        id: "creation-7-days",
        title: "Creation: 7 Days of Wonder",
        scriptureRef: "Genesis 1–2",
        memoryVerse: "In the beginning God created the heavens and the earth. — Genesis 1:1",
        moralHeart: "Wonder & Gratitude for God's World",
        setting: "Radiant untouched ancient Garden of Eden bursting with sunlit rivers, blooming wildflowers, gentle baby animals, and starry skies",
        visualAnchor: "a glowing golden ancient Eden storybook landscape filled with gentle baby lions, lambs, butterflies, rainbows, and sparkling stars celebrating God's Creation"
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
        setting: "Cozy sunlit-and-starlit ancient Bethlehem stone stable beneath a brilliant golden star with fluffy lambs",
        visualAnchor: "peaceful newborn Baby Jesus wrapped in a soft cream linen cloth resting in a simple ancient wooden manger beside gentle Mary in the EXACT same modest ancient pale blue woven shawl and cream tunic, and kind Joseph in an ancient brown woven linen tunic tied with a brown hemp rope cord"
      },
      {
        id: "jesus-calms-storm",
        title: "Jesus Calms the Stormy Sea",
        scriptureRef: "Mark 4:35–41",
        memoryVerse: "Even the wind and the waves obey Him! — Mark 4:41",
        moralHeart: "Peace Over Fear",
        setting: "Ancient wooden Galilee fishing boat on sparkling waters turning calm beneath golden skies",
        visualAnchor: "warm compassionate Jesus with shoulder-length dark brown hair, neat beard, and gentle brown eyes, wearing the EXACT same ancient full-length long-sleeved cream woven linen robe with a simple soft blue woven sash tied cleanly at the waist and ancient leather sandals"
      },
      {
        id: "feeding-5000",
        title: "The Boy Who Shared 5 Loaves & 2 Fish",
        scriptureRef: "John 6:1–14",
        memoryVerse: "God loves a cheerful giver. — 2 Corinthians 9:7",
        moralHeart: "Generosity & Sharing",
        setting: "Sunny ancient green hillside overlooking the Sea of Galilee dotted with cheerful families",
        visualAnchor: "smiling young ancient Israelite boy with curly brown hair and brown eyes wearing the EXACT same ancient knee-length short-sleeved tan woven linen tunic tied with a twisted brown hemp rope cord, offering a small woven basket with five round barley loaves and two fish to kind Jesus in a cream woven linen robe"
      },
      {
        id: "zacchaeus-tree",
        title: "Zacchaeus in the Sycamore Tree",
        scriptureRef: "Luke 19:1–10",
        memoryVerse: "For the Son of Man came to seek and to save the lost. — Luke 19:10",
        moralHeart: "Kindness & A Changed Heart",
        setting: "Sunny ancient Jericho village street shaded by a grand leafy sycamore tree",
        visualAnchor: "small cheerful Zacchaeus with curly dark hair and bright brown eyes wearing the EXACT same ancient short-sleeved olive green woven linen tunic tied at the waist with a twisted brown hemp rope cord and ancient leather sandals"
      },
      {
        id: "jesus-children",
        title: "Jesus Blesses the Little Children",
        scriptureRef: "Mark 10:13–16",
        memoryVerse: "Let the little children come to Me, for the kingdom of God belongs to such as these. — Mark 10:14",
        moralHeart: "Every Child is Treasured by God",
        setting: "Warm sunlit ancient olive grove filled with blooming wildflowers and stone paths",
        visualAnchor: "warm smiling Jesus wearing the EXACT same ancient full-length cream woven linen robe with a soft blue woven sash and ancient sandals, seated peacefully among joyful children in simple ancient woven linen tunics tied with brown rope cords"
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
        setting: "Warm winding ancient dusty hillside road between Jerusalem and Jericho with olive trees",
        visualAnchor: "kind caring Samaritan traveler with warm brown eyes wearing the EXACT same ancient knee-length short-sleeved striped ochre and cream woven linen tunic tied at the waist with a twisted brown hemp rope cord and ancient leather sandals, accompanied by a sweet little gray donkey"
      },
      {
        id: "lost-sheep",
        title: "The Parable of the Lost Sheep",
        scriptureRef: "Luke 15:3–7",
        memoryVerse: "The Lord is my shepherd, I lack nothing. — Psalm 23:1",
        moralHeart: "God Never Stops Loving & Finding Us",
        setting: "Rolling ancient sunlit green meadows dotted with wildflowers at golden sunset",
        visualAnchor: "gentle loving shepherd with curly dark hair and warm brown eyes wearing the EXACT same ancient knee-length short-sleeved cream woven linen tunic tied at the waist with a twisted brown hemp rope cord, carrying a wooden crook and a tiny fluffy white lamb"
      },
      {
        id: "wise-builder",
        title: "The Wise Builder on the Solid Rock",
        scriptureRef: "Matthew 7:24–27",
        memoryVerse: "The Lord is my rock, my fortress and my deliverer. — Psalm 18:2",
        moralHeart: "Building Life on God's Truth",
        setting: "Cozy ancient stone cottage standing steady on a sunlit rocky cliff beside a sparkling stream",
        visualAnchor: "cheerful wise ancient builder with brown hair and kind eyes wearing the EXACT same ancient short-sleeved warm tan woven linen tunic tied at the waist with a twisted brown hemp rope cord and ancient leather sandals"
      },
      {
        id: "mustard-seed",
        title: "The Tiny Mustard Seed",
        scriptureRef: "Matthew 13:31–32",
        memoryVerse: "If you have faith as small as a mustard seed, nothing will be impossible. — Matthew 17:20",
        moralHeart: "Little Faith Grows Big",
        setting: "Vibrant sunlit ancient village garden where a tiny golden seed sprouts into a grand shady tree full of singing birds",
        visualAnchor: "curious smiling child with brown eyes wearing the EXACT same ancient short-sleeved cream woven linen tunic tied at the waist with a twisted brown hemp rope cord and ancient sandals, admiring a tiny golden seed beside a huge blooming garden tree"
      },
      {
        id: "prodigal-son",
        title: "The Loving Father's Welcome Home",
        scriptureRef: "Luke 15:11–32",
        memoryVerse: "Give thanks to the Lord, for He is good; His love endures forever. — Psalm 107:1",
        moralHeart: "Unconditional Love & Forgiveness",
        setting: "Warm sunlit ancient hillside stone homestead with olive trees and a joyful family welcome table",
        visualAnchor: "joyful loving father with warm brown eyes and gray-flecked beard wearing the EXACT same ancient full-length long-sleeved warm cream and burgundy woven linen robe tied with a twisted brown hemp rope cord and ancient sandals"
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
        setting: "Sunlit ancient orchard garden with stone pathways and blooming fruit trees",
        visualAnchor: "sweet fluffy white lamb and cheerful white dove tending a glowing sunlit ancient orchard full of golden figs, olives, pomegranates, and flowers"
      },
      {
        id: "bedtime-psalm-23",
        title: "Goodnight with the Good Shepherd (Psalm 23)",
        scriptureRef: "Psalm 23",
        memoryVerse: "In peace I will lie down and sleep, for You alone, Lord, make me dwell in safety. — Psalm 4:8",
        moralHeart: "Peaceful Sleep & God's Gentle Care",
        setting: "Quiet starlit ancient green pasture beside still shimmering waters under a soft glowing crescent moon",
        visualAnchor: "cozy fluffy white little lamb resting peacefully in soft green grass beneath twinkling bedtime stars while a gentle shepherd in an ancient cream woven linen tunic with brown rope waist cord keeps watch"
      },
      {
        id: "thankful-heart",
        title: "The Ten Friends & the Thankful Heart",
        scriptureRef: "Luke 17:11–19",
        memoryVerse: "Give thanks in all circumstances. — 1 Thessalonians 5:18",
        moralHeart: "Saying Thank You to God",
        setting: "Bright sunlit ancient village square lined with olive trees and warm limestone homes",
        visualAnchor: "joyful grateful ancient traveler with warm brown eyes wearing the EXACT same ancient knee-length short-sleeved tan woven linen tunic tied at the waist with a twisted brown hemp rope cord and ancient sandals"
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
