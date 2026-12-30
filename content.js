// Everything you can read or see on the site is in this file. Edit here only.

const ART = "art/"; // your pictures and videos are in this folder

const SITE = {
  // false = the whole site is black and white. true = your art shows in colour, the rest stays black and white.
  artInColour: true,

  name: ["Piyathip", "Wanphruet"],
  signature: "JUKAS",
  role: "2D artist for games",
  intro: "Hi! I'm a Digital Game student at Chiang Mai University. I want to be an artist whose work moves and motivates people :D",
  email: "murmurmere@gmail.com",

  // Icons next to About me, left to right. An icon stays hidden until its address is filled in.
  // Icons are ready for ArtStation, X, Instagram, Facebook and itch.io.
  links: [
    ["ArtStation", ""],
    ["X", "https://x.com/BnnToki"],
    ["Instagram", "https://www.instagram.com/bnn_toki"],
    ["Facebook", "https://www.facebook.com/na.thiphy.wan.phvti"],
    ["itch.io", "https://jukas.itch.io"],
  ],

  // The Contact me box at the end of the game pages and the Work page. The button writes to the email above, the icons are the links above.
  // contactMark: the words with the yellow highlighter. They must also be in contactText, letter for letter. "" = no highlighter.
  contactTitle: "Contact me",
  contactText: "I'm looking for an internship as a 2D artist / illustrator. If you think I'd fit your team, send me an email. I'd love to hear about your game.",
  contactMark: "an internship as a 2D artist / illustrator",
  contactButton: "Email me",

  // The words in the menu at the top.
  menu: { home: "Home", games: "Games", work: "Work", contact: "Contact" },

  // The tear-off tabs, left to right. The first one is also the picture shown on the flyer.
  tabs: ["bar410", "tapbt", "heatwave", "dg", "pavroyage"],
  hint: "Take a tab to see the game",

  // The pictures next to About me. The first one shows first, then they take turns.
  // show: which part stays visible when the picture is cropped. "50% 0%" keeps the top, "50% 100%" keeps the bottom.
  aboutTitle: "About me",
  aboutSeconds: 10, // a new picture comes every 10 seconds. 0 = never change.
  aboutSlide: 2, // how many seconds the slide takes. Bigger is slower.
  aboutPictures: [
    { src: ART + "personal-03.webp", w: 2048, h: 2048, show: "50% 4%", alt: "A vampire girl with long pink hair and a cream sweater" },
    { src: ART + "personal-01.webp", w: 2078, h: 2200, show: "50% 14%", alt: "Two girls in Halloween costumes among pumpkins" },
    { src: ART + "personal-02.webp", w: 2560, h: 1440, show: "50% 50%", alt: "Three characters splashing water at Songkran" },
  ],
};

// sticker: file in /stickers. size: [width, height] of that file.
// art: { src, alt, w, h, caption } where w and h are the picture's real size.
// logoAt: only when the big picture already has the logo in it. The sticker lands on top of that logo.
//         [centre from the left, centre from the top, width], all in % of the picture.
// video: only for animations. src is then the still picture shown until the video plays.
const PROJECTS = {
  bar410: {
    name: "BAR 410",
    sticker: "bar410",
    size: [808, 703],
    role: "Concept artist, 2D artist",
    line: "A narrative game where you tend bar in a quiet European town, and every customer at your counter carries a life far more complex than it appears.",
    facts: [["Status", "In progress"]],
    cover: { src: ART + "bar410-cover.webp", w: 1280, h: 720, alt: "Five customers drinking at the bar under warm lamps, with the BAR 410 logo" },
    hero: { src: ART + "bar410-hero.webp", w: 3840, h: 1240, alt: "Wide view of the bar with five customers sitting in a row" },
    sections: [
      {
        title: "Lead visuals",
        text: ["I was assigned the lead visuals: concept art, character art, QTE animation and promo art."],
        art: [
          { src: ART + "bar410-lead-visuals-1.webp", w: 940, h: 640, alt: "BAR 410 neon logo" },
          { src: ART + "bar410-lead-visuals-2.webp", w: 965, h: 589, alt: "Rough concept of the game screen with a customer and the drink-making panel" },
        ],
      },
      {
        title: "Characters",
        text: [
          "The story is about the customers more than the bartender. I gave each one unique features, as if they were the main character of their own story.",
          "Some of those features come from what people find attractive, because I wanted every customer to be likeable in some way.",
        ],
        art: [{ src: ART + "bar410-characters.webp", w: 3300, h: 650, alt: "Line-up of eight customers from the game" }],
      },
      {
        title: "Steam capsule",
        text: [
          "The customers' body language and the overall colour should say that this game holds many stories: bitter, funny and heart-warming.",
          "I made rough concepts for the team to choose from, and we went with the first one. The characters stand out most, because the game is about them.",
        ],
        art: [{ src: ART + "bar410-steam-capsule.webp", w: 1920, h: 620, alt: "Four rough concepts for the Steam capsule" }],
      },
      {
        title: "Testing the sizes",
        text: ["I checked every capsule size in a Steam capsule tester made with claude.ai, which saved a lot of time."],
        art: [
          { src: ART + "bar410-testing-the-sizes-1.webp", w: 2239, h: 1324, alt: "The capsule art in the size tester" },
          { src: ART + "bar410-testing-the-sizes-2.webp", w: 2227, h: 1333, alt: "The capsule art previewed on a store page" },
        ],
      },
      {
        title: "Promo art",
        text: [
          "I drew promo art as a boost on social media, so more people hear about BAR 410 and our fans have something to enjoy.",
        ],
        art: [
          { src: ART + "bar410-promo-art-1.webp", w: 950, h: 640, alt: "Line drawing of Owen and Isla in a beach episode" },
          { src: ART + "bar410-promo-art-2.webp", w: 810, h: 1080, alt: "Promo picture for Thailand Game Festival" },
        ],
      },
    ],
  },

  tapbt: {
    name: "Tapbt 'n Jmn",
    sticker: "tapbt",
    size: [1097, 743],
    role: "Artist",
    line: "Fifteen minigames of music, memories and chaos. Six characters try to enjoy Songkran Day while playful troublemakers turn it upside down.",
    facts: [
      ["My part", "The logo, the key art and three minigames"],
      ["Team", "One of four artists"],
      ["Made for", "Thailand Summer Jam 2026, in one week"],
      ["Tools", "Paint Tool SAI"],
      ["Status", "Released"],
    ],
    play: ["Play in browser", "https://kaori20114.itch.io/tapbt-n-jmn"],
    cover: { src: ART + "tapbt-cover.webp", w: 1920, h: 800, alt: "Tapbt 'n Jmn key art: the cast under a blue sky with the game logo" },
    logoAt: [48.8, 35.8, 45],
    sections: [
      {
        title: "Logo and key art",
        text: ["I drew the logo, the wide key art at the top of this page and the tall version."],
        art: [
          { src: ART + "tapbt-logo-sketch.webp", w: 1337, h: 809, alt: "Rough version of the Tapbt 'n Jmn logo in a splash of water", caption: "The logo sketch. The finished logo is the sticker at the top." },
          { src: ART + "tapbt-wide-rough.webp", w: 1920, h: 800, alt: "Rough line sketch of the wide key art", caption: "The wide key art as a rough sketch." },
          { src: ART + "tapbt-wide-colour.webp", w: 1920, h: 800, alt: "The wide key art with flat colours and blue sketch lines", caption: "Colours going in, with the sketch lines still showing." },
          { src: ART + "tapbt-tall-steps.webp", w: 2120, h: 1280, alt: "Four steps of the tall key art: rough sketch, grey tones, colours and the finished picture", caption: "The tall version, from rough sketch to finished art." },
        ],
      },
      {
        title: "Three of the 15 minigames",
        text: [
          "I drew the reporter, the cold drink and the changing room. For each one I sketched a good hit and a fail, and some have endings too.",
          "By this jam I had more experience making games. The lessons from the jam the year before helped me make sharper decisions.",
        ],
        art: [
          { src: ART + "tapbt-board-reporter.webp", w: 1976, h: 322, alt: "Five storyboard frames: a reporter on camera, a good hit, a fail, a bad end and a good end", caption: "The reporter, with both endings." },
          { src: ART + "tapbt-final-reporter.webp", w: 1920, h: 1080, alt: "Gameplay: the reporter poses on camera as a jet of water misses him, marked Perfect", caption: "The reporter in the finished game." },
          { src: ART + "tapbt-board-drink.webp", w: 1670, h: 370, alt: "Four storyboard frames: a cold drink with a straw, a good hit, a fail and a bad end", caption: "The cold drink." },
          { src: ART + "tapbt-final-drink.webp", w: 1920, h: 1080, alt: "Gameplay: a character in glasses enjoys a cold drink through a straw, marked Perfect", caption: "The cold drink in the finished game." },
          { src: ART + "tapbt-board-changing-room.webp", w: 1256, h: 304, alt: "Three storyboard frames: a girl in a changing room, a good outfit, and a pear costume as the fail", caption: "The changing room. Fail, and you get a pear." },
          { src: ART + "tapbt-final-changing-room.webp", w: 1920, h: 1080, alt: "Gameplay: a girl shows an outfit in the changing room while a friend watches, marked Perfect", caption: "The changing room in the finished game." },
          { src: ART + "tapbt-board-flowers.webp", w: 1940, h: 290, alt: "Five storyboard frames: a smiling girl and a hand, a good hit with flowers in her hair, a fail, a good end and a bad end", caption: "I storyboarded this one too." },
        ],
      },
      {
        title: "Disc labels",
        text: ["I also sketched disc labels, including one for the tutorial."],
        art: [
          { src: ART + "tapbt-discs.webp", w: 2300, h: 1140, alt: "Two yellow disc labels: one with two characters facing each other, and one marked Tutorial" },
        ],
      },
    ],
  },

  heatwave: {
    name: "Heatwave Frenzy",
    sticker: "heatwave",
    size: [1034, 465],
    role: "2D artist",
    line: "A WarioWare-style summer road trip. Jammy, an office lady, rents a very cheap car and has to survive the heat one microgame at a time.",
    facts: [
      ["My part", "The traffic light microgame"],
      ["Team", "One of six artists at Lek Ngak Daeng"],
      ["Made for", "Thailand Summer Jam 2025, in one week"],
      ["Logo", "Drawn by a teammate"],
      ["Status", "Finished"],
    ],
    play: ["Play in browser", "https://siameseoperator.itch.io/heatwave-frenzy"],
    cover: { src: ART + "home-2026-12-30-2.webp", w: 1920, h: 800, alt: "Gameplay: driving down a summer road between microgames" },
    hero: { src: ART + "heatwave-cover.webp", video: ART + "heatwave-cover.mp4", w: 1280, h: 720, alt: "Gameplay: driving down a summer road between microgames" },
    sections: [
      {
        title: "The traffic light microgame",
        text: [
          "This is the microgame I worked on. Jammy waits at the light while other cars go past, and drives off when it turns green.",
          "My sketch already had the view from behind the car, the light in the corner and the button to press.",
        ],
        art: [
          { src: ART + "heatwave-traffic-sketch.webp", w: 620, h: 300, alt: "Two rough sketches of the car at a traffic light, marked Stop and Go, with an up arrow key below", caption: "My sketch: stop on red, press up on green." },
          { src: ART + "heatwave-traffic.webp", video: ART + "heatwave-traffic.mp4", w: 1280, h: 720, alt: "Gameplay: Jammy waits at the traffic light, then drives off on green", caption: "The same scene in the finished game." },
        ],
      },
      {
        title: "Learning in one week",
        text: [
          "The hard part was understanding what each part of the game needed, and managing my time. We only had one week, and I didn't have much experience making games back then.",
          "I also sketched microgames about volleyball, windscreen wipers and a seat belt.",
        ],
        art: [
          { src: ART + "heatwave-volleyball.webp", w: 640, h: 262, alt: "Two rough sketches of a girl hitting a volleyball on a beach at sunset, with the arrow key to press" },
          { src: ART + "heatwave-wipers-and-seat-belt.webp", w: 872, h: 362, alt: "Rough sketches of a windscreen with wipers and a seat belt being buckled, with the arrow keys to press" },
        ],
      },
      {
        title: "Side panels",
        text: ["Each microgame has a picture on both sides of the screen. I drew these two, with Jammy and the dog."],
        art: [
          { src: ART + "heatwave-side-panels.webp", w: 650, h: 1080, alt: "Two tall panels: Jammy shouting Nooooo as drops fall from the sky, and a dog in sunglasses shouting Bowwww" },
        ],
      },
    ],
  },

  dg: {
    name: "DG is a \"Game\"",
    sticker: "dg",
    size: [755, 638],
    role: "2D artist, concept artist",
    line: "A 2D pixel sim about student life in the Digital Game major at the College of Arts, Media and Technology (CAMT), Chiang Mai University.",
    facts: [
      ["Team", "One of four artists"],
      ["Made for", "CAMT Open House 2025"],
      ["Tools", "Pixquare"],
      ["Status", "In progress"],
    ],
    play: ["Play in browser", "https://kaori20114.itch.io/dg-is-a-game"],
    cover: { src: ART + "home-2026-12-30-3.webp", w: 1920, h: 800, alt: "Gameplay: the player meets friends on campus" },
    hero: { src: ART + "dg-cover.webp", video: ART + "dg-cover.mp4", w: 1280, h: 630, alt: "Gameplay: the player meets friends on campus" },
    sections: [
      {
        title: "Early concept art",
        text: [
          "Our goal was to help players understand the basics of the major. I was assigned the concept art, and I wanted the content to be easy to reach and fun for all ages.",
        ],
        art: [
          { src: ART + "dg-early-concept-art.webp", w: 1713, h: 827, alt: "Sketches of the game screens and student characters" },
        ],
      },
      {
        title: "Backgrounds and animation",
        text: [
          "I used Pixquare for the character animation and the backgrounds. They are based on real CAMT buildings.",
          "I left out or simplified many details because of copyright, the canvas size and the overall look of the game.",
        ],
        art: [
          { src: ART + "dg-backgrounds-and-animation-1.webp", w: 1922, h: 498, alt: "Pixel art backgrounds for each year of study" },
          { src: ART + "dg-backgrounds-and-animation-2.webp", video: ART + "dg-backgrounds-and-animation-2.mp4", w: 1280, h: 720, alt: "Gameplay: walking through a campus building" },
        ],
      },
      {
        title: "Graduation",
        text: [
          "The ending felt incomplete at first, so I added a graduation. It is a once-in-a-lifetime event at the end of your first time in college.",
        ],
        art: [{ src: ART + "dg-graduation.webp", w: 900, h: 800, alt: "Three pixel art students in graduation gowns" }],
      },
    ],
  },

  pavroyage: {
    name: "Pavroyage",
    sticker: "pavroyage",
    size: [709, 356],
    role: "Concept artist, 2D artist, 3D artist",
    line: "A turn-based roguelike RPG. You get isekai'd into a medieval fantasy world built on the ruins of ours, and take guild quests to survive while you look for a way home.",
    facts: [
      ["My part", "All the 2D art, the hero models and part of the story"],
      ["Team", "Student group project"],
      ["Made for", "Game Development 3 class, 2026"],
      ["Tools", "Paint Tool SAI, Blender, Figma"],
      ["Status", "In progress"],
    ],
    cover: { src: ART + "home-2026-12-30-1.webp", w: 1920, h: 1080, alt: "Pavroyage Saga banner with the two heroes" },
    sections: [
      {
        title: "Two heroes, one script",
        text: [
          "You can play as either hero, but the story and the lines stay the same. So my brief to myself was \"the same, but different\": both say the same words, each in their own way.",
          "They look nothing alike, but I gave them analogous colours, the ones that sit side by side on the colour wheel. They share most of the same beliefs, but still differ in places.",
        ],
        art: [
          { src: ART + "pavroyage-heroes.webp", w: 948, h: 721, alt: "The two heroes: one with short pink hair and goggles, one with long purple hair and a green skirt", caption: "The current designs." },
          { src: ART + "pavroyage-colours.webp", w: 2048, h: 1040, alt: "Both heroes on either side of a colour wheel, with the three main colours of each one marked around it", caption: "Each hero's main colours on the wheel. Purple, maroon, pink and orange sit together, while green and brown sit apart." },
          { src: ART + "pavroyage-early.webp", w: 2000, h: 1060, alt: "Line sketches of earlier versions of the two heroes", caption: "Some of the earlier versions." },
        ],
      },
      {
        title: "From drawing to 3D model",
        text: [
          "I drew front and side references, modelled both heroes in Blender, then unwrapped the UVs and painted the textures in Paint Tool SAI.",
          "The hard part was that I was still new to Blender, and some steps had no tutorial. I kept asking people who know it well. It was slower, but both models got finished.",
        ],
        art: [
          { src: ART + "pavroyage-model-red.webp", w: 1693, h: 535, alt: "The pink-haired hero's 3D model from the front, side, back and an angle", caption: "The finished models, from every side." },
          { src: ART + "pavroyage-model-purple.webp", w: 1690, h: 538, alt: "The purple-haired hero's 3D model from the front, side, back and an angle" },
          { src: ART + "pavroyage-references.webp", w: 2000, h: 840, alt: "Front and side reference drawings of both heroes with their arms out", caption: "The references I modelled from." },
          { src: ART + "pavroyage-blender.webp", w: 1680, h: 1050, alt: "The untextured model in Blender, standing between its front and side references", caption: "Modelling in Blender: 4,464 triangles." },
          { src: ART + "pavroyage-textures.webp", w: 2632, h: 640, alt: "Painted textures for both heroes, each next to its UV layout", caption: "The painted textures, each next to its UV layout." },
        ],
      },
      {
        title: "The guild and the forest",
        text: [
          "My teammates gave me the jobs: guild keeper, blacksmith, guild merchant and travelling traders. I based the designs on the kinds of characters each of us likes.",
          "The guild is inspired by art for D&D games. You trade, find quests and meet people downstairs, and sleep upstairs to get your health back.",
        ],
        art: [
          { src: ART + "pavroyage-npcs.webp", w: 2000, h: 737, alt: "Colour sketches of four guild characters: a cat girl, a traveller with a big backpack, a fox-eared character and a dwarf", caption: "Characters you meet." },
          { src: ART + "pavroyage-guild.webp", w: 2048, h: 1195, alt: "Cutaway concept art of the guild hall, with chairs, tables, doors and tanks drawn separately", caption: "The guild hall, with its props." },
          { src: ART + "pavroyage-forest.webp", w: 2048, h: 1195, alt: "Concept art of a forest clearing with a blue slime, and the trees, rocks and bush needed to build it", caption: "The forest stage, with a list of what to build in 3D." },
        ],
      },
      {
        title: "Home is a feeling",
        text: [
          "Our class theme was \"What does home mean to you?\" My answer was that home isn't only a place, it's a feeling. So the story is about being far from home and fighting to get back.",
          "I helped write it, and drew storyboards so the whole team could picture the same game.",
        ],
        art: [
          { src: ART + "pavroyage-storyboards.webp", w: 1427, h: 513, alt: "Six rough storyboards: title screen, choosing a hero, picking a quest, travelling, meeting an enemy and fighting", caption: "From the title screen to the first fight." },
          { src: ART + "pavroyage-shop.webp", w: 1777, h: 627, alt: "Rough storyboards of the blacksmith and shop screens", caption: "The blacksmith and the shop." },
        ],
      },
    ],
  },

  catxel: {
    name: "Catxel: Daily Meow",
    sticker: "catxel",
    size: [526, 566],
    role: "Animated LINE stickers",
    line: "A set of 24 animated LINE stickers for Catxel, a pet simulation game, made with Naplab Studio. It was my first sticker set.",
    facts: [["Client", "Naplab Studio"], ["Tools", "Pixquare"]],
    play: ["See it on the LINE Store", "https://store.line.me/stickershop/product/36763480/th"],
    cover: { src: ART + "catxel-a-chubbier-cat-2.webp", video: ART + "catxel-a-chubbier-cat-2.mp4", w: 1152, h: 648, alt: "The final set of 24 animated cat stickers" },
    sections: [
      {
        title: "The brief",
        text: [
          "The studio asked for 24 animated stickers that all work in daily chat, expressions that read easily, and a white cat who looks cute and playful.",
          "I looked through the LINE Store for the expressions people use most, read the creation guidelines, and listed every expression in the draft.",
        ],
        art: [
          { src: ART + "catxel-the-brief.webp", w: 2560, h: 1257, alt: "The expression list and rough sketches for each sticker" },
        ],
      },
      {
        title: "A chubbier cat",
        text: [
          "Once the studio had picked the drafts, I turned them into pixel art in Pixquare.",
          "They then asked for a chubbier mascot, because the cat loves food. The first picture is the early set and the second is the final one.",
        ],
        art: [
          { src: ART + "catxel-a-chubbier-cat-1.webp", video: ART + "catxel-a-chubbier-cat-1.mp4", w: 1152, h: 648, alt: "Early version of the sticker set", caption: "Early version" },
          { src: ART + "catxel-a-chubbier-cat-2.webp", video: ART + "catxel-a-chubbier-cat-2.mp4", w: 1152, h: 648, alt: "Final version of the sticker set", caption: "Final version" },
        ],
      },
      {
        title: "The loop problem",
        text: [
          "Before sending the work, I ran an import test. I used ezgif.com to turn the GIFs into APNGs, and at first I ran into problems with the loop count.",
          "I searched for a fix, and with help from AI I found that ezgif.com has its own loop tool.",
        ],
        art: [
          { src: ART + "catxel-the-loop-problem.webp", w: 1328, h: 855, alt: "The LINE sticker upload page showing a loop count error" },
        ],
      },
    ],
  },
};

// Work made with a studio or a partner. It shows at the top of the Work page, not on the flyer.
const CLIENT = {
  name: "Client work",
  projects: ["catxel"],
  button: "See the project",
};

const PERSONAL = {
  name: "Personal work",
  sticker: "personal", // filled in from the file
  size: [0, 0],
  line: "My own drawings, including fan art.",
  art: [
    { src: ART + "personal-01.webp", w: 2078, h: 2200, alt: "Two girls in Halloween costumes among pumpkins" },
    { src: ART + "personal-02.webp", w: 2560, h: 1440, alt: "Three characters splashing water at Songkran" },
    { src: ART + "personal-03.webp", w: 2048, h: 2048, alt: "Adoptable character: a vampire girl with long pink hair" },
    { src: ART + "personal-04.webp", w: 1225, h: 1011, alt: "A blonde girl in a dress and a dark-haired boy holding a tray" },
    { src: ART + "personal-05.webp", w: 1800, h: 1800, alt: "A blue character, bright neon shapes and the word Bamm" },
    { src: ART + "personal-06.webp", w: 960, h: 960, alt: "A small tired boy surrounded by green smoke" },
    { src: ART + "personal-07.webp", w: 1360, h: 1221, alt: "Two girls hugging and waving" },
    { src: ART + "personal-08.webp", w: 1291, h: 1238, alt: "A boy with an umbrella finds a cat boy in a box marked Adopt me" },
    { src: ART + "personal-09.webp", w: 3170, h: 1432, alt: "A blond character with a tail lying among bananas and red ribbon" },
    { src: ART + "personal-10.webp", w: 1800, h: 2400, alt: "A blond student with a tail saying Plus Ultra" },
    { src: ART + "personal-11.webp", w: 1484, h: 1401, alt: "An invisible girl and a faded boy in school uniform" },
  ],
};
