// English copy for the wallpaper library (used on /en/wallpaper and /en/wallpaper/[slug])
const WALLPAPER_EN = {
  magazine: {
    name: 'Magazine Covers',
    desc: 'Fashion-magazine style wallpapers with a clean, premium look',
    titles: { m1: 'Minimal Chic', m2: 'Premium Texture', m3: 'Editorial Layout', m4: 'Retro Style', m5: 'Clean Cover' },
  },
  space: {
    name: 'Space & Mars',
    desc: 'Vast star fields, the Martian surface and deep-space vistas',
    titles: { s1: 'Starry River', s2: 'Mars Surface', s3: 'Galaxy Tunnel', s4: 'Nebula Swirl', s5: 'Deep Space' },
  },
  people: {
    name: 'Portraits',
    desc: 'Portrait photography, street style and studio portraits',
    titles: { p1: 'Street Light', p2: 'Monochrome Portrait', p3: 'Natural Light', p4: 'City Silhouette', p5: 'Art Portrait' },
  },
  mountains: {
    name: 'Mountains & Forests',
    desc: 'Majestic peaks, deep forests and natural landscapes',
    titles: { mt1: 'Snow Peaks', mt2: 'Forest Dawn', mt3: 'Deep Canyon', mt4: 'Misty Ridge', mt5: 'Forest Stream' },
  },
  seasons: {
    name: 'Four Seasons',
    desc: 'Spring blooms, summer rain, autumn leaves and winter snow',
    titles: { se1: 'Spring Bloom', se2: 'Summer Song', se3: 'Autumn Gold', se4: 'Winter Snow', se5: 'After Rain' },
  },
  anime: {
    name: 'Anime',
    desc: 'Popular anime characters and stylish illustrations',
    titles: { a1: 'Soft Anime Style', a2: 'Cyberpunk', a3: 'Healing Style', a4: 'Action & Battle', a5: 'Ancient Style' },
  },
  city: {
    name: 'Cities & Architecture',
    desc: 'Skyscrapers, city night views and architectural design',
    titles: { c1: 'City Skyline', c2: 'Neon Night', c3: 'Building Lines', c4: 'Old Alley', c5: 'Bridge & River' },
  },
  ocean: {
    name: 'Ocean & Sea',
    desc: 'Blue waters, waves, beaches and underwater worlds',
    titles: { o1: 'Blue Sea & Sky', o2: 'Waves on Shore', o3: 'Sunset Coast', o4: 'Coral Reef', o5: 'Starry Sea' },
  },
  flowers: {
    name: 'Flowers & Wildlife',
    desc: 'Macro flower shots, birds and tiny wildlife',
    titles: { f1: 'Rose Bloom', f2: 'Butterfly Feeding', f3: 'Kingfisher on Branch', f4: 'Sunflower Field', f5: 'Lotus Pond Moonlight' },
  },
  minimal: {
    name: 'Minimal & Abstract',
    desc: 'Geometric shapes, gradients and minimal art',
    titles: { mi1: 'Geometry', mi2: 'Gradient Rhythm', mi3: 'Line Art', mi4: 'Color Clash', mi5: 'Negative Space' },
  },
}

export function wpCatEn(id) {
  return WALLPAPER_EN[id] || null
}

export function wpTitleEn(catId, wpId, fallback) {
  return WALLPAPER_EN[catId]?.titles?.[wpId] || fallback || ''
}

export default WALLPAPER_EN
