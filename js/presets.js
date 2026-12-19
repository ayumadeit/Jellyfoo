/**
 * jellyfoo — Color Palettes and Jelly Presets
 * @type {ReadonlyArray<{n: string, c: string, e: string}>}
 */
const PRESETS = [
  { n: 'Bubblegum Pink',  c: '#FF8FB8', e: '#C8B6FF' },
  { n: 'Blueberry Dream', c: '#8EC5FF', e: '#C8B6FF' },
  { n: 'Grape Soda',      c: '#B08CFF', e: '#FF8FB8' },
  { n: 'Peachy Glow',     c: '#FFB98A', e: '#FFC4DD' },
  { n: 'Minty Fresh',     c: '#8EEBB8', e: '#A9D8FF' },
  { n: 'Strawberry Milk', c: '#FFB3C9', e: '#FFF9F2' },
  { n: 'Cosmic Jelly',    c: '#7A5CFF', e: '#FF8FB8' },
  { n: 'Matcha Latte',    c: '#A5E89E', e: '#FFF3B0' },
  { n: 'Honey Lemon',     c: '#FFD97D', e: '#FFCBA4' },
  { n: 'Cotton Candy',    c: '#FFB8E0', e: '#A9D8FF' },
  { n: 'Ocean Breeze',    c: '#7CE8FF', e: '#B8F2D0' }
,
  { n: 'Lavender Mist', c: '#D8C8FF', e: '#FFC4DD' }
,
  { n: 'Coral Sunset', c: '#FF9E8A', e: '#FFD97D' }
,
  { n: 'Berry Sorbet', c: '#E87EA1', e: '#C8B6FF' }
,
  { n: 'Pistachio Cream', c: '#B5EAD7', e: '#FFF9F2' }
,
  { n: 'Rose Quartz', c: '#F7CAC9', e: '#C8B6FF' }
,
  { n: 'Sky Pop', c: '#89CFF0', e: '#B8F2D0' }
,
  { n: 'Mango Tango', c: '#FFBE76', e: '#FF8FB8' }
,
  { n: 'Midnight Plum', c: '#6C5B7B', e: '#C06C84' }
,
  { n: 'Cherry Blossom', c: '#FFB7C5', e: '#FFF0F5' }
,
  { n: 'Periwinkle', c: '#CCCCFF', e: '#A9D8FF' }
,
  { n: 'Apricot Fizz', c: '#FFAD87', e: '#FFF3B0' }
,
  { n: 'Seafoam Mint', c: '#98FB98', e: '#A9D8FF' }
,
  { n: 'Lilac Cloud', c: '#E0BBE4', e: '#FEC8D8' }
,
  { n: 'Melon Pop', c: '#FF9AA2', e: '#B5EAD7' }
,
  { n: 'Buttercream', c: '#FFF1A8', e: '#FFC4DD' }
,
  { n: 'Glacier Ice', c: '#B0E0E6', e: '#E0FFFF' }
,
  { n: 'Tangerine', c: '#FFA07A', e: '#FFD97D' }
,
  { n: 'Orchid Glow', c: '#DA70D6', e: '#C8B6FF' }
,
  { n: 'Honeydew', c: '#C1F0C1', e: '#FFF9F2' }
,
  { n: 'Starlight', c: '#9BB1FF', e: '#FF8FB8' }
,
  { n: 'Lychee Pearl', c: '#FFD1DC', e: '#FFF5F7' }
,
  { n: 'Blue Lagoon', c: '#72DDF7', e: '#B388EB' }
,
  { n: 'Cantaloupe', c: '#FFC09F', e: '#FFEE93' }
,
  { n: 'Spearmint', c: '#A0E7E5', e: '#B4F8C8' }
,
  { n: 'Wisteria', c: '#C9A0DC', e: '#FBE7C6' }
,
  { n: 'Guava Fizz', c: '#FF85A1', e: '#FBB1BD' }
,
  { n: 'Lemonade', c: '#FFF59D', e: '#FFE082' }
,
  { n: 'Frostbite', c: '#A8DADC', e: '#F1FAEE' }
,
  { n: 'Papaya', c: '#FF9F68', e: '#FFD166' }
,
  { n: 'Amethyst', c: '#9D4EDD', e: '#E0AAFF' }
,
  { n: 'Key Lime', c: '#C7F9CC', e: '#80ED99' }
,
  { n: 'Cloudberry', c: '#FFB5A7', e: '#FCD5CE' }
,
  { n: 'Hibiscus', c: '#F28482', e: '#F5CAC3' }
,
  { n: 'Permafrost', c: '#CAF0F8', e: '#90E0EF' }
,
  { n: 'Nectarine', c: '#FF9770', e: '#FFD670' }
,
  { n: 'Twilight', c: '#7400B8', e: '#6930C3' }
,
  { n: 'Rosewater', c: '#F4ACB7', e: '#FFCAD4' }
,
  { n: 'Chambray', c: '#A2D2FF', e: '#BDE0FE' }
,
  { n: 'Buttercup', c: '#FFE66D', e: '#FFF3B0' }
,
  { n: 'Vanilla Bean', c: '#FFF3E0', e: '#FFC4DD' }
,
  { n: 'Plum Sorbet', c: '#9B5DE5', e: '#F15BB5' }
,
  { n: 'Aqua Mint', c: '#00F5D4', e: '#00BBF9' }
,
  { n: 'Sugar Plum', c: '#DDA0DD', e: '#FFC4DD' }
,
  { n: 'Mint Julep', c: '#A8E6CF', e: '#DCEDC1' }
,
  { n: 'Peach Sorbet', c: '#FFD3B6', e: '#FFAAA5' }
,
  { n: 'Blueberry Fizz', c: '#A0C4FF', e: '#BDB2FF' }
,
  { n: 'Lemon Zest', c: '#FDFFB6', e: '#CAFFBF' }
,
  { n: 'Cotton Cloud', c: '#FFC6FF', e: '#9BF6FF' }
,
  { n: 'Strawberry Pop', c: '#FFADAD', e: '#FFD6A5' }
,
  { n: 'Glacier Mint', c: '#9BF6FF', e: '#CAFFBF' }
,
  { n: 'Lavender Haze', c: '#BDB2FF', e: '#FFC6FF' }
,
  { n: 'Apricot Cream', c: '#FFD6A5', e: '#FDFFB6' }
,
  { n: 'Berry Cream', c: '#F2B5D4', e: '#EFF7F6' }
,
  { n: 'Citrus Burst', c: '#FFE156', e: '#FF9F1C' }
,
  { n: 'Mint Breeze', c: '#B8E0D2', e: '#D6EADF' }
,
  { n: 'Iris Mist', c: '#C8B6FF', e: '#E7C6FF' }
,
  { n: 'Coral Reef', c: '#FF8A80', e: '#FFD180' }
,
  { n: 'Dewdrop', c: '#E0F7FA', e: '#B2EBF2' }
,
  { n: 'Marshmallow', c: '#FFF0F5', e: '#FFE4E1' }
,
  { n: 'Jade', c: '#A3D9B1', e: '#E0F2E9' }
,
  { n: 'Cotton Blossom', c: '#FFD6E0', e: '#FFACC7' }
,
  { n: 'Blueberry Milk', c: '#B8C0FF', e: '#E7C6FF' }
,
  { n: 'Melon Sorbet', c: '#FFCAD4', e: '#B5EAD7' }
,
  { n: 'Pistachio Mint', c: '#C7E8CA', e: '#DDF7E3' }
,
  { n: 'Sunbeam', c: '#FFF3B0', e: '#FFE066' }
,
  { n: 'Lilac Mist', c: '#E2CFEA', e: '#A06CD5' }
,
  { n: 'Peach Nectar', c: '#FFC8A2', e: '#FF9AA2' }
,
  { n: 'Sea Glass', c: '#A2D2FF', e: '#BDE0FE' }
,
  { n: 'Berry Fizz', c: '#FF758F', e: '#FFB3C1' }
];

window.PRESETS = Object.freeze(PRESETS);
