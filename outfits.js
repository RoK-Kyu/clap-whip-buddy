// Shared by the main process (require) and the pages (<script src>).
(function (root) {
  // colors: top = hoodie/shirt, dark = shading/hood, trim = accent, pants, shoes, hair
  // parts: hood, headphones ('neck' | 'head'), hat, face, cape, collar, item, chest, long (robe/coat), hairStyle
  const OUTFITS = [
    // ---------- unlocked by level ----------
    { id: 'hoodie', name: 'Gamer Hoodie', kind: 'level', level: 1,
      top: '#7c3aed', dark: '#5b21b6', trim: '#22d3ee', pants: '#1f2937', shoes: '#f8fafc', hair: '#3b2416',
      hood: true, headphones: 'neck', item: 'can' },
    { id: 'streamer', name: 'Streamer', kind: 'level', level: 3,
      top: '#111827', dark: '#030712', trim: '#f43f5e', pants: '#374151', shoes: '#f43f5e', hair: '#1c1917',
      hood: true, headphones: 'head', item: 'controller', chest: 'play' },
    { id: 'ninja', name: 'Shadow Ninja', kind: 'level', level: 5,
      top: '#1e293b', dark: '#0f172a', trim: '#ef4444', pants: '#0f172a', shoes: '#0f172a', hair: '#111827',
      hat: 'headband', item: 'shuriken', chest: 'belt' },
    { id: 'pirate', name: 'Pirate Captain', kind: 'level', level: 7,
      top: '#b91c1c', dark: '#7f1d1d', trim: '#facc15', pants: '#292524', shoes: '#292524', hair: '#3b2416',
      hat: 'tricorn', face: 'eyepatch', long: true, chest: 'buttons' },
    { id: 'astronaut', name: 'Astronaut', kind: 'level', level: 10,
      top: '#e5e7eb', dark: '#9ca3af', trim: '#3b82f6', pants: '#d1d5db', shoes: '#6b7280', hair: '#3b2416',
      hat: 'helmet', chest: 'patch' },
    { id: 'king', name: 'Gamer King', kind: 'level', level: 14,
      top: '#6d28d9', dark: '#4c1d95', trim: '#facc15', pants: '#1f2937', shoes: '#facc15', hair: '#3b2416',
      hat: 'crown', cape: '#dc2626', collar: 'fur', item: 'goldController' },
    { id: 'wizard', name: 'Code Wizard', kind: 'level', level: 18,
      top: '#1d4ed8', dark: '#1e3a8a', trim: '#fde047', pants: '#1e3a8a', shoes: '#1e3a8a', hair: '#e5e7eb',
      hat: 'wizard', long: true, chest: 'stars', item: 'wand' },

    // ---------- seasonal: earn 10 whips during the season, keep forever ----------
    { id: 'sweater', name: 'Ber-Months Sweater', kind: 'season', season: { from: '09-01', to: '12-31', label: 'Sep 1 – Dec 31' }, need: 10,
      top: '#15803d', dark: '#166534', trim: '#dc2626', pants: '#1f2937', shoes: '#f8fafc', hair: '#3b2416',
      hat: 'beanie', chest: 'tree', item: 'cocoa' },
    { id: 'santa', name: 'Santa Gamer', kind: 'season', season: { from: '12-01', to: '01-06', label: 'Dec 1 – Jan 6' }, need: 10,
      top: '#dc2626', dark: '#991b1b', trim: '#ffffff', pants: '#991b1b', shoes: '#111827', hair: '#3b2416',
      hat: 'santa', chest: 'fluff', item: 'candycane' },
    { id: 'newyear', name: 'New Year Party', kind: 'season', season: { from: '12-26', to: '01-07', label: 'Dec 26 – Jan 7' }, need: 10,
      top: '#0f172a', dark: '#020617', trim: '#facc15', pants: '#1f2937', shoes: '#facc15', hair: '#3b2416',
      hat: 'party', face: 'starglasses', chest: 'sparkle', item: 'horn' },
    { id: 'lunar', name: 'Lunar New Year', kind: 'season', season: { from: '01-15', to: '02-20', label: 'Jan 15 – Feb 20' }, need: 10,
      top: '#dc2626', dark: '#991b1b', trim: '#facc15', pants: '#111827', shoes: '#111827', hair: '#111827',
      hat: 'lunar', chest: 'frogs', item: 'envelope' },
    { id: 'valentine', name: 'Valentine', kind: 'season', season: { from: '02-07', to: '02-16', label: 'Feb 7 – Feb 16' }, need: 10,
      top: '#f472b6', dark: '#db2777', trim: '#ffffff', pants: '#831843', shoes: '#ffffff', hair: '#3b2416',
      hood: true, hat: 'hearts', chest: 'heart', item: 'balloon' },
    { id: 'summer', name: 'Summer Beach', kind: 'season', season: { from: '03-15', to: '05-31', label: 'Mar 15 – May 31' }, need: 10,
      top: '#f97316', dark: '#c2410c', trim: '#fde047', pants: '#0ea5e9', shoes: '#fde047', hair: '#3b2416',
      hat: 'straw', face: 'sunglasses', chest: 'flowers', item: 'halohalo' },
    { id: 'rainy', name: 'Rainy Season', kind: 'season', season: { from: '06-15', to: '09-15', label: 'Jun 15 – Sep 15' }, need: 10,
      top: '#facc15', dark: '#ca8a04', trim: '#1d4ed8', pants: '#1e3a8a', shoes: '#1d4ed8', hair: '#3b2416',
      hat: 'rainhat', long: true, chest: 'buttons', item: 'umbrella' },
    { id: 'halloween', name: 'Vampire', kind: 'season', season: { from: '10-15', to: '11-02', label: 'Oct 15 – Nov 2' }, need: 10,
      top: '#111827', dark: '#030712', trim: '#b91c1c', pants: '#111827', shoes: '#111827', hair: '#0b0b0b', hairStyle: 'slick',
      cape: '#111827', collar: 'vampire', face: 'fangs', chest: 'bat', item: 'pumpkin' }
  ];

  function monthDay(d) { return (d.getMonth() + 1) * 100 + d.getDate(); }
  function parseMD(s) { const [m, d] = s.split('-').map(Number); return m * 100 + d; }
  function inSeason(outfit, date = new Date()) {
    if (outfit.kind !== 'season') return false;
    const md = monthDay(date), from = parseMD(outfit.season.from), to = parseMD(outfit.season.to);
    return from <= to ? (md >= from && md <= to) : (md >= from || md <= to);
  }

  // XP needed to go from level L to L+1
  function xpToNext(level) { return 10 + 5 * (level - 1); }
  function levelInfo(xp) {
    let level = 1, rest = xp;
    while (rest >= xpToNext(level)) { rest -= xpToNext(level); level++; }
    return { level, into: rest, need: xpToNext(level) };
  }

  const api = { OUTFITS, inSeason, xpToNext, levelInfo };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else root.Outfits = api;
})(this);
