// GameNoel 4 Catalog
export const LEVEL_TARGETS = {
  fast: [55, 60, 65, 70, 75, 80],
  classic: [110, 120, 130, 140, 150, 160],
};

export const LEVEL_DURATIONS = {
  fast: [30, 60, 90, 120, 150, 180],
  classic: [60, 120, 180, 240, 300, 360],
};

export const LEVEL_DEFS = [
  { level: 1, name: 'Sweet Candy', categories: ['candy'], unlockText: 'Candy Canes & Treats unlocked!' },
  { level: 2, name: 'Sparkling Baubles', categories: ['candy', 'ornament'], unlockText: 'Glitter Ornaments unlocked!' },
  { level: 3, name: 'Toy Wonderland', categories: ['candy', 'ornament', 'toy'], unlockText: 'Toys, Bears & Bells unlocked!' },
  { level: 4, name: 'Snow & Reindeer', categories: ['candy', 'ornament', 'toy', 'miniChar'], unlockText: 'Mini Snowmen & Reindeer unlocked!' },
  { level: 5, name: 'Mystery Gift Boxes', categories: ['candy', 'ornament', 'toy', 'miniChar', 'giftBox'], unlockText: 'Mystery Gift Boxes unlocked!' },
  { level: 6, name: 'Santa Finale', categories: ['candy', 'ornament', 'toy', 'miniChar', 'giftBox', 'santaDecor'], unlockText: 'Santa & Sleigh Decor unlocked!' },
];

export const CATEGORY_META = {
  candy: { id: 'candy', name: 'Candy', icon: '🍬' },
  ornament: { id: 'ornament', name: 'Baubles', icon: '🔮' },
  toy: { id: 'toy', name: 'Toys', icon: '🧸' },
  miniChar: { id: 'miniChar', name: 'Snow & Deer', icon: '⛄' },
  giftBox: { id: 'giftBox', name: 'Gift Boxes', icon: '🎁' },
  santaDecor: { id: 'santaDecor', name: 'Santa Decor', icon: '🎅' },
};

export const CANDY_VARIANTS = [
  { id: 'c_snow1', name: 'Ice Snowflake', kind: 'snowflake', color: '#e1f5fe', accent: '#29b6f6', size: 19.8 },
  { id: 'c_cane1', name: 'Candy Cane', kind: 'cane', color: '#ffffff', accent: '#e53935', size: 24 },
  { id: 'c_lolli1', name: 'Red Swirl Pop', kind: 'lollipop', color: '#ef5350', accent: '#ffffff', size: 22 },
  { id: 'c_cotton1', name: 'Pink Cotton Pop', kind: 'cotton', color: '#f48fb1', accent: '#fce4ec', size: 23 },
  { id: 'c_choco1', name: 'Choco Bar', kind: 'choco', color: '#6d4c41', accent: '#ffd54f', size: 22 },
  { id: 'c_star1', name: 'Star Candy', kind: 'starCandy', color: '#ffca28', accent: '#e65100', size: 24.2 },
  { id: 'c_wrap1', name: 'Mint Drop', kind: 'wrapped', color: '#26a69a', accent: '#e0f2f1', size: 21 },
];

export const ORNAMENT_VARIANTS = [
  { id: 'o_red', name: 'Ruby Bauble', color: '#e53935', accent: '#ffd54f', pattern: 'stripe', size: 23 },
  { id: 'o_gold', name: 'Gold Bauble', color: '#fbc02d', accent: '#fff8e1', pattern: 'dots', size: 23 },
  { id: 'o_blue', name: 'Frost Bauble', color: '#1e88e5', accent: '#e1f5fe', pattern: 'snowflake', size: 23 },
  { id: 'o_green', name: 'Pine Bauble', color: '#2e7d32', accent: '#ffd54f', pattern: 'stripe', size: 23 },
  { id: 'o_pink', name: 'Rose Bauble', color: '#ec407a', accent: '#ffffff', pattern: 'dots', size: 23 },
  { id: 'o_purple', name: 'Plum Bauble', color: '#8e24aa', accent: '#f3e5f5', pattern: 'snowflake', size: 23 },
  { id: 'o_teal', name: 'Aqua Bauble', color: '#00897b', accent: '#e0f7fa', pattern: 'glitter', size: 23 },
  { id: 'o_silver', name: 'Silver Bauble', color: '#546e7a', accent: '#e0f7fa', pattern: 'glitter', size: 23 },
];

export const TOY_VARIANTS = [
  { id: 't_bear', name: 'Teddy Bear', kind: 'bear', color: '#e6a55f', accent: '#e53935', size: 25 },
  { id: 't_doll', name: 'Snow Doll', kind: 'doll', color: '#ec407a', accent: '#ffd54f', size: 25 },
  { id: 't_car', name: 'Toy Car', kind: 'car', color: '#e53935', accent: '#ffd54f', size: 26 },
  { id: 't_tree', name: 'Mini Tree', kind: 'miniTree', color: '#2e7d32', accent: '#ffd54f', size: 25 },
  { id: 't_lantern', name: 'Noel Lantern', kind: 'lantern', color: '#ef5350', accent: '#ffd54f', size: 25 },
  { id: 't_drum', name: 'Toy Drum', kind: 'drum', color: '#1e88e5', accent: '#ffd54f', size: 25 },
  { id: 't_bell', name: 'Gold Bell', kind: 'bell', color: '#fbc02d', accent: '#d32f2f', size: 24 },
  { id: 't_bear2', name: 'Polar Bear', kind: 'bear', color: '#eceff1', accent: '#1e88e5', size: 25 },
  { id: 't_doll2', name: 'Elf Doll', kind: 'doll', color: '#8f9e52', accent: '#ef5350', size: 25 },
  { id: 't_car2', name: 'Blue Racer', kind: 'car', color: '#1976d2', accent: '#ffffff', size: 26 },
  { id: 't_lantern2', name: 'Frost Lantern', kind: 'lantern', color: '#26a69a', accent: '#fff8e1', size: 25 },
  { id: 't_bell2', name: 'Ruby Bell', kind: 'bell', color: '#d32f2f', accent: '#ffd54f', size: 24 },
  { id: 't_bear3', name: 'Honey Bear', kind: 'bear', color: '#d4825a', accent: '#ffd54f', size: 25 },
  { id: 't_bear4', name: 'Berry Bear', kind: 'bear', color: '#f48fb1', accent: '#26a69a', size: 25 },
];

export const MINI_CHAR_VARIANTS = [
  { id: 'mc_snow_r', name: 'Red Scarf Snowman', kind: 'snowman', scarf: '#e53935', hat: '#263238', size: 25 },
  { id: 'mc_snow_b', name: 'Blue Scarf Snowman', kind: 'snowman', scarf: '#1e88e5', hat: '#1565c0', size: 25 },
  { id: 'mc_snow_g', name: 'Green Scarf Snowman', kind: 'snowman', scarf: '#2e7d32', hat: '#c62828', size: 25 },
  { id: 'mc_snow_p', name: 'Pink Scarf Snowman', kind: 'snowman', scarf: '#ec407a', hat: '#6a1b9a', size: 25 },
  { id: 'mc_deer_r', name: 'Rudolph', kind: 'reindeer', fur: '#f4a261', nose: '#e53935', size: 25 },
  { id: 'mc_deer_g', name: 'Gold Deer', kind: 'reindeer', fur: '#f6bd60', nose: '#fbc02d', size: 25 },
  { id: 'mc_deer_w', name: 'Snow Deer', kind: 'reindeer', fur: '#cfd8dc', nose: '#ec407a', size: 25 },
  { id: 'mc_deer_d', name: 'Cocoa Deer', kind: 'reindeer', fur: '#f28482', nose: '#ff7043', size: 25 },
];

export const GIFT_BOX_COLORS = [
  { id: 'gb_blue', colorName: 'Blue', boxColor: '#1e88e5', ribbon: '#ffd54f', prizes: ['robot', 'ipad'] },
  { id: 'gb_red', colorName: 'Red', boxColor: '#e53935', ribbon: '#fff59d', prizes: ['iphone', 'robot'] },
  { id: 'gb_yellow', colorName: 'Gold', boxColor: '#fbc02d', ribbon: '#d32f2f', prizes: ['gamepad', 'ipad'] },
];

export const PRIZE_META = {
  robot: { id: 'robot', name: 'Toy Robot', bonus: 120 },
  ipad: { id: 'ipad', name: 'Mini Tablet', bonus: 160 },
  iphone: { id: 'iphone', name: 'Holiday Phone', bonus: 180 },
  gamepad: { id: 'gamepad', name: 'Game Pad', bonus: 140 },
};

export const SANTA_DECOR_VARIANTS = [
  { id: 'sd_santa1', name: 'Santa Mini', kind: 'santaMini', color: '#d32f2f', size: 26 },
  { id: 'sd_sleigh1', name: 'Red Sleigh', kind: 'sleighMini', color: '#c62828', size: 26 },
  { id: 'sd_wreath', name: 'Holly Wreath', kind: 'wreath', color: '#2e7d32', size: 25 },
  { id: 'sd_stock', name: 'Gift Stocking', kind: 'stockingDecor', color: '#e53935', size: 25 },
  { id: 'sd_star', name: 'Top Star', kind: 'starTop', color: '#ffd54f', size: 25 },
  { id: 'sd_bow', name: 'Gold Bow', kind: 'bow', color: '#ef5350', size: 24 },
  { id: 'sd_santa2', name: 'Gold Santa', kind: 'santaMini', color: '#f9a825', size: 26 },
  { id: 'sd_sleigh2', name: 'Gold Sleigh', kind: 'sleighMini', color: '#f9a825', size: 26 },
  { id: 'sd_wreath2', name: 'Frost Wreath', kind: 'wreath', color: '#00897b', size: 25 },
  { id: 'sd_bow2', name: 'Royal Bow', kind: 'bow', color: '#1e88e5', size: 24 },
  { id: 'sd_bell3', name: 'Festive Bell', kind: 'bow', color: '#fbc02d', size: 24 },
];

export const DEFAULT_SLEIGH_CONFIG = {
  sleighIdx: 0,
  faceIdx: 0,
  hatIdx: 0,
  coatIdx: 0,
  santaScarfIdx: 0,
  scarfIdx: 0,
  antlerIdx: 0,
  furIdx: 0,
  deerEyeIdx: 0,
};

export const S2_EYES = [
  { id: 'eye_coal', name: 'Coal Eyes', color: '#263238', style: 'round' },
  { id: 'eye_sparkle', name: 'Sparkle', color: '#1565c0', style: 'sparkle' },
  { id: 'eye_happy', name: 'Happy Arc', color: '#263238', style: 'happy' },
  { id: 'eye_wink', name: 'Wink', color: '#263238', style: 'wink' },
  { id: 'eye_star', name: 'Star Eyes', color: '#fbc02d', style: 'star' },
  { id: 'eye_heart', name: 'Heart Eyes', color: '#e53935', style: 'heart' },
  { id: 'eye_sleepy', name: 'Sleepy', color: '#37474f', style: 'sleepy' },
  { id: 'eye_green', name: 'Emerald', color: '#2e7d32', style: 'sparkle' },
];

export const S2_NOSES = [
  { id: 'nose_carrot', name: 'Carrot', color: '#fb8c00', style: 'carrot' },
  { id: 'nose_carrot_long', name: 'Long Carrot', color: '#f57c00', style: 'carrotLong' },
  { id: 'nose_red', name: 'Ruby Nose', color: '#e53935', style: 'round' },
  { id: 'nose_gold', name: 'Gold Button', color: '#ffd54f', style: 'round' },
  { id: 'nose_star', name: 'Star Nose', color: '#ffb300', style: 'triangle' },
  { id: 'nose_coal', name: 'Small Coal', color: '#37474f', style: 'small' },
  { id: 'nose_pink', name: 'Berry Nose', color: '#ec407a', style: 'round' },
  { id: 'nose_mint', name: 'Mint Cone', color: '#26a69a', style: 'carrot' },
];

export const S2_MOUTHS = [
  { id: 'mouth_smile', name: 'Smile', color: '#37474f', style: 'smile' },
  { id: 'mouth_laugh', name: 'Joyful', color: '#c62828', style: 'laugh' },
  { id: 'mouth_pebble', name: 'Coal Dots', color: '#263238', style: 'pebble' },
  { id: 'mouth_wow', name: 'Surprised', color: '#37474f', style: 'wow' },
  { id: 'mouth_cat', name: 'Kitty', color: '#455a64', style: 'cat' },
  { id: 'mouth_smirk', name: 'Cozy', color: '#5d4037', style: 'smirk' },
  { id: 'mouth_rose', name: 'Rose Smile', color: '#ad1457', style: 'smile' },
  { id: 'mouth_cheer', name: 'Cheer', color: '#d84315', style: 'laugh' },
];

export const S2_HATS = [
  { id: 'hat_top', name: 'Top Hat', color: '#263238', accent: '#e53935', style: 'top' },
  { id: 'hat_santa', name: 'Santa Hat', color: '#d32f2f', accent: '#ffffff', style: 'santa' },
  { id: 'hat_elf', name: 'Elf Hat', color: '#2e7d32', accent: '#ffd54f', style: 'elf' },
  { id: 'hat_crown', name: 'Gold Crown', color: '#ffd54f', accent: '#e53935', style: 'crown' },
  { id: 'hat_beanie_b', name: 'Blue Beanie', color: '#1e88e5', accent: '#ffffff', style: 'beanie' },
  { id: 'hat_beanie_p', name: 'Pink Beanie', color: '#ec407a', accent: '#fff8e1', style: 'beanie' },
  { id: 'hat_gold_top', name: 'Royal Top', color: '#6a1b9a', accent: '#ffd54f', style: 'top' },
  { id: 'hat_frost_elf', name: 'Frost Elf', color: '#00897b', accent: '#e0f7fa', style: 'elf' },
];

export const S2_SCARVES = [
  { id: 'sc_red', name: 'Red Stripe', color: '#e53935', stripe: '#ffffff' },
  { id: 'sc_blue', name: 'Frost Blue', color: '#1e88e5', stripe: '#ffd54f' },
  { id: 'sc_green', name: 'Pine Plaid', color: '#2e7d32', stripe: '#c8e6c9' },
  { id: 'sc_gold', name: 'Gold Trim', color: '#fbc02d', stripe: '#d32f2f' },
  { id: 'sc_purple', name: 'Berry Knit', color: '#8e24aa', stripe: '#f8bbd0' },
  { id: 'sc_teal', name: 'Mint Knit', color: '#00897b', stripe: '#ffffff' },
  { id: 'sc_coral', name: 'Coral Knit', color: '#ff7043', stripe: '#fff8e1' },
  { id: 'sc_navy', name: 'Midnight', color: '#283593', stripe: '#90caf9' },
];

export const S2_ARMS = [
  { id: 'arm_twig', name: 'Twig Arm', color: '#6d4c41', accent: '#5d4037', style: 'twig' },
  { id: 'arm_twig3', name: '3-Branch Twig', color: '#795548', accent: '#5d4037', style: 'twig3' },
  { id: 'arm_snow', name: 'Snow Twig', color: '#795548', accent: '#ffffff', style: 'twigSnow' },
  { id: 'arm_mitten_r', name: 'Red Mitten', color: '#6d4c41', accent: '#e53935', style: 'mitten' },
  { id: 'arm_mitten_g', name: 'Green Mitten', color: '#6d4c41', accent: '#2e7d32', style: 'mitten' },
  { id: 'arm_mitten_b', name: 'Blue Mitten', color: '#6d4c41', accent: '#1e88e5', style: 'mitten' },
  { id: 'arm_candy', name: 'Candy Arm', color: '#ffffff', accent: '#e53935', style: 'candyArm' },
  { id: 'arm_candy_g', name: 'Mint Candy', color: '#ffffff', accent: '#2e7d32', style: 'candyArm' },
];

export const S2_STARS = [
  { id: 'st_gold', name: 'Gold Star', color: '#ffd54f', inner: '#fff8e1', points: 5, scale: 1.25 },
  { id: 'st_spark', name: '4-Point Star', color: '#fff59d', inner: '#fbc02d', points: 4, scale: 1.3 },
  { id: 'st_ruby', name: 'Ruby Star', color: '#ef5350', inner: '#ffd54f', points: 5, scale: 1.2 },
  { id: 'st_ice', name: 'Ice Star', color: '#81d4fa', inner: '#ffffff', points: 6, scale: 1.22 },
];

export const S2_LIGHTS = [
  { id: 'lt_warm', name: 'Warm Glow', color: '#ffd54f', kind: 'bulb' },
  { id: 'lt_red', name: 'Red Bulb', color: '#ff5252', kind: 'bulb' },
  { id: 'lt_green', name: 'Green Bulb', color: '#69f0ae', kind: 'bulb' },
  { id: 'lt_blue', name: 'Blue Bulb', color: '#40c4ff', kind: 'bulb' },
  { id: 'lt_multi', name: 'LED Blink', color: '#ff4081', kind: 'ledMulti' },
  { id: 'lt_flake', name: 'Snowflake', color: '#ffffff', kind: 'flake' },
  { id: 'lt_pink', name: 'Pink Bulb', color: '#ff80ab', kind: 'bulb' },
  { id: 'lt_violet', name: 'Violet Bulb', color: '#ea80fc', kind: 'bulb' },
];

export const S2_TEXT_STAMPS = [
  { id: 'tx_sm_1', name: 'Yo! yo! yo!', text: 'Yo! yo! yo!', color: '#c62828', bg: 'rgba(255,255,255,0.94)', border: '#ffd54f' },
  { id: 'tx_sm_2', name: 'Hihihi...', text: 'Hihihi...', color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
  { id: 'tx_sm_3', name: 'Hey, bro!', text: 'Hey, bro!', color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { id: 'tx_sm_4', name: 'Woohoo!', text: 'Woohoo!', color: '#e65100', bg: '#fff8e1', border: '#ffb300' },
  { id: 'tx_sm_5', name: 'Yippee!', text: 'Yippee!', color: '#1b5e20', bg: '#e8f5e9', border: '#66bb6a' },
  { id: 'tx_sm_6', name: 'So cool!', text: 'So cool!', color: '#00695c', bg: '#e0f2f1', border: '#4db6ac' },
  { id: 'tx_sm_7', name: 'Yay! Snow!', text: 'Yay! Snow!', color: '#1565c0', bg: '#e1f5fe', border: '#4fc3f7' },
  { id: 'tx_sm_8', name: 'High five!', text: 'High five!', color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
];

export const S2_TREE_TEXT_STAMPS = [
  { id: 'tx_tr_1', name: 'Merry Noel', text: 'Merry Noel!', color: '#c62828', bg: 'rgba(255,255,255,0.94)', border: '#ffd54f' },
  { id: 'tx_tr_2', name: 'Joy & Peace', text: 'Joy & Peace', color: '#1b5e20', bg: '#fffde7', border: '#66bb6a' },
  { id: 'tx_tr_3', name: 'Let It Snow', text: 'Let It Snow!', color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { id: 'tx_tr_4', name: 'Best Wishes', text: 'Best Wishes', color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
  { id: 'tx_tr_5', name: 'Sparkle Bright', text: 'Sparkle Bright', color: '#e65100', bg: '#fff8e1', border: '#ffb300' },
  { id: 'tx_tr_6', name: 'Warm & Cozy', text: 'Warm & Cozy', color: '#4e342e', bg: '#efebe9', border: '#bcaaa4' },
  { id: 'tx_tr_7', name: 'Magic Night', text: 'Magic Night', color: '#283593', bg: '#e8eaf6', border: '#7986cb' },
  { id: 'tx_tr_8', name: 'Happy Holidays', text: 'Happy Holidays', color: '#00695c', bg: '#e0f2f1', border: '#4db6ac' },
];

export const S2_FINALE_TEXT_CHIPS = [
  { id: 'ft_1', name: 'Merry Christmas!', text: 'Merry Christmas!', color: '#c62828', bg: 'rgba(255,255,255,0.94)', border: '#ffd54f' },
  { id: 'ft_2', name: 'Happy New Year!', text: 'Happy New Year!', color: '#0d47a1', bg: '#e3f2fd', border: '#64b5f6' },
  { id: 'ft_3', name: 'Warm Wishes', text: 'Warm Wishes', color: '#1b5e20', bg: '#e8f5e9', border: '#66bb6a' },
  { id: 'ft_4', name: 'Peace & Joy', text: 'Peace & Joy', color: '#6a1b9a', bg: '#f3e5f5', border: '#ce93d8' },
  { id: 'ft_5', name: 'Season Greetings', text: 'Season Greetings', color: '#e65100', bg: '#fff8e1', border: '#ffb300' },
  { id: 'ft_6', name: 'Love & Light', text: 'Love & Light', color: '#ad1457', bg: '#fce4ec', border: '#f48fb1' },
];

export const S2_GROUND_TREES = [
  { id: 'gt_pine_s', name: 'Snow Pine', color: '#43a047', dark: '#2e7d32', snow: true, scale: 1.0, tiers: 3 },
  { id: 'gt_pine_l', name: 'Tall Pine', color: '#388e3c', dark: '#1b5e20', snow: true, star: true, scale: 1.25, tiers: 4 },
  { id: 'gt_decor', name: 'Lit Tree', color: '#4caf50', dark: '#2e7d32', snow: false, lights: true, star: true, scale: 1.05, tiers: 3 },
  { id: 'gt_frost', name: 'Frost Spruce', color: '#66bb6a', dark: '#388e3c', snow: true, lights: true, scale: 0.92, tiers: 3 },
  { id: 'gt_cypress', name: 'Cypress', color: '#4db6ac', dark: '#00897b', snow: true, star: false, scale: 1.05, kind: 'cypress' },
  { id: 'gt_cedar', name: 'Gold Cedar', color: '#558b2f', dark: '#33691e', snow: true, lights: true, star: true, scale: 1.08, kind: 'cedar' },
];

export const S2_HOUSES = [
  { id: 'hs_chalet', name: 'Alpine Chalet', wall: '#d7a86e', roof: '#2c5364', door: '#5d4037', window: '#ffe082', snow: true, kind: 'chalet' },
  { id: 'hs_blue', name: 'Blue Cabin', wall: '#e3f2fd', roof: '#1565c0', door: '#5d4037', window: '#fff59d', snow: true, kind: 'cabin' },
  { id: 'hs_ginger', name: 'Gingerbread', wall: '#a16b47', roof: '#ffffff', door: '#e53935', window: '#ffecb3', snow: true, kind: 'ginger' },
  { id: 'hs_igloo', name: 'Snow Igloo', wall: '#e1f5fe', roof: '#b3e5fc', door: '#0277bd', window: '#81d4fa', kind: 'igloo' },
  { id: 'hs_cottage', name: 'Berry Cottage', wall: '#fff3e0', roof: '#d32f2f', door: '#8d6e63', window: '#ffe082', snow: true, kind: 'cottage' },
  { id: 'hs_chapel', name: 'Winter Chapel', wall: '#f5f5f5', roof: '#3949ab', door: '#6d4c41', window: '#ffd54f', snow: true, kind: 'chapel' },
];

export const S2_SLEIGH_STYLES = [
  { id: 'sl_red', name: 'Classic Red', body: '#d32f2f', trim: '#ffd54f', runner: '#eceff1' },
  { id: 'sl_gold', name: 'Royal Gold', body: '#f9a825', trim: '#fff8e1', runner: '#ffe082' },
  { id: 'sl_blue', name: 'Frost Blue', body: '#1976d2', trim: '#e1f5fe', runner: '#cfd8dc' },
  { id: 'sl_coral', name: 'Coral', body: '#ff7043', trim: '#fff8e1', runner: '#ffe0b2' },
  { id: 'sl_mint', name: 'Mint', body: '#26a69a', trim: '#e0f2f1', runner: '#b2dfdb' },
  { id: 'sl_rose', name: 'Rose Pink', body: '#ec407a', trim: '#fce4ec', runner: '#f8bbd0' },
  { id: 'sl_sky', name: 'Sky Blue', body: '#42a5f5', trim: '#e3f2fd', runner: '#bbdefb' },
  { id: 'sl_emerald', name: 'Emerald', body: '#43a047', trim: '#ffd54f', runner: '#c8e6c9' },
];

export const S2_SANTA_FACES = [
  { id: 'sf_jolly', name: 'Jolly Smile', skin: '#ffdbac', beard: 'full', expr: 'smile' },
  { id: 'sf_wink', name: 'Wink Santa', skin: '#ffdbac', beard: 'full', expr: 'wink' },
  { id: 'sf_glasses', name: 'Glasses', skin: '#f5cfa0', beard: 'long', expr: 'glasses' },
  { id: 'sf_blush', name: 'Rosy Cheeks', skin: '#ffe0bd', beard: 'short', expr: 'blush' },
];

export const S2_SANTA_HATS = [
  { id: 'sh_red', name: 'Red Hat', color: '#d32f2f', trim: '#ffffff' },
  { id: 'sh_gold', name: 'Gold Hat', color: '#c62828', trim: '#ffd54f' },
  { id: 'sh_blue', name: 'Blue Hat', color: '#1565c0', trim: '#ffffff' },
  { id: 'sh_green', name: 'Green Hat', color: '#2e7d32', trim: '#ffd54f' },
];

export const S2_SANTA_COATS = [
  { id: 'sc_red', name: 'Ruby Coat', color: '#d32f2f', trim: '#ffffff' },
  { id: 'sc_velvet', name: 'Royal Velvet', color: '#8e24aa', trim: '#ffd54f' },
  { id: 'sc_frost', name: 'Frost Coat', color: '#1e88e5', trim: '#ffffff' },
  { id: 'sc_emerald', name: 'Emerald Coat', color: '#2e7d32', trim: '#ffd54f' },
];

export const S2_SANTA_SCARVES = [
  { id: 'ssc_0', name: 'Classic White', color: '#ffffff', trim: '#ffd54f' },
  { id: 'ssc_1', name: 'Gold Trim', color: '#ffe082', trim: '#c62828' },
  { id: 'ssc_2', name: 'Pine Green', color: '#2e7d32', trim: '#ffd54f' },
  { id: 'ssc_3', name: 'Frost Blue', color: '#90caf9', trim: '#ffffff' },
  { id: 'ssc_4', name: 'Rose Pink', color: '#f48fb1', trim: '#ffffff' },
  { id: 'ssc_5', name: 'Coral Glow', color: '#ff8a65', trim: '#ffffff' },
  { id: 'ssc_6', name: 'Mint Trim', color: '#4db6ac', trim: '#ffd54f' },
  { id: 'ssc_7', name: 'Sunny Gold', color: '#ffd54f', trim: '#e65100' },
];

export const S2_SKY_BIRDS = [
  { id: 'bird_dove', name: 'Snow Dove', color: '#ffffff', wing: '#b0bec5', beak: '#fb8c00' },
  { id: 'bird_robin', name: 'Red Robin', color: '#e53935', wing: '#fb8c00', beak: '#fbc02d' },
  { id: 'bird_blue', name: 'Blue Jay', color: '#1e88e5', wing: '#42a5f5', beak: '#ffd54f' },
  { id: 'bird_gold', name: 'Gold Finch', color: '#fbc02d', wing: '#f57c00', beak: '#f97316' },
  { id: 'bird_owl', name: 'Snow Owl', color: '#eceff1', wing: '#b0bec5', beak: '#ff8f00' },
  { id: 'bird_pink', name: 'Pink Bird', color: '#ec407a', wing: '#f48fb1', beak: '#ffe082' },
  { id: 'bird_mint', name: 'Mint Bird', color: '#26a69a', wing: '#80cbc4', beak: '#ffd54f' },
  { id: 'bird_violet', name: 'Violet Bird', color: '#8e24aa', wing: '#ce93d8', beak: '#fff59d' },
];

export const S2_ANTLERS = [
  { id: 'an_classic', name: 'Classic', style: 'classic' },
  { id: 'an_royal', name: 'Royal', style: 'royal' },
  { id: 'an_wide', name: 'Wide', style: 'wide' },
  { id: 'an_short', name: 'Cute Short', style: 'short' },
  { id: 'an_sparkle', name: 'Gold Glow', style: 'sparkle' },
  { id: 'an_frost', name: 'Frost Crown', style: 'royal' },
  { id: 'an_ruby', name: 'Ruby Glow', style: 'sparkle' },
  { id: 'an_mini', name: 'Tiny Pair', style: 'short' },
];

export const S2_DEER_FURS = [
  { id: 'df_peach', name: 'Light Orange', color: '#f4a261' },
  { id: 'df_cocoa', name: 'Warm Cocoa', color: '#a17056' },
  { id: 'df_snow', name: 'Snow White', color: '#eceff1' },
  { id: 'df_caramel', name: 'Caramel', color: '#c68b59' },
  { id: 'df_honey', name: 'Honey', color: '#e8b86d' },
  { id: 'df_cream', name: 'Cream', color: '#f5e6cc' },
  { id: 'df_cinnamon', name: 'Cinnamon', color: '#d4825a' },
  { id: 'df_sand', name: 'Sand', color: '#d9b99b' },
];

export const S2_DEER_EYES = [
  { id: 'de_sparkle', name: 'Sparkle', style: 'sparkle' },
  { id: 'de_happy', name: 'Happy', style: 'happy' },
  { id: 'de_wink', name: 'Wink', style: 'wink' },
  { id: 'de_star', name: 'Star', style: 'star' },
];
