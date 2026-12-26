// Self-contained SVG posters keep the starter collection working offline.
// When adding a movie you can paste any image URL into the posterURL field.
function makePoster(title, tagline, from, to, accent) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 400 600">
    <defs>
      <linearGradient id="bg" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0" stop-color="${from}"/>
        <stop offset="1" stop-color="${to}"/>
      </linearGradient>
      <radialGradient id="glow" cx="50%" cy="38%" r="55%">
        <stop offset="0" stop-color="${accent}" stop-opacity="0.55"/>
        <stop offset="1" stop-color="${accent}" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="400" height="600" fill="url(#bg)"/>
    <rect width="400" height="600" fill="url(#glow)"/>
    <circle cx="200" cy="225" r="112" fill="none" stroke="${accent}" stroke-opacity="0.55" stroke-width="2"/>
    <circle cx="200" cy="225" r="84" fill="none" stroke="${accent}" stroke-opacity="0.35" stroke-width="1"/>
    <path d="M0 430 L120 355 L215 425 L310 340 L400 410 L400 600 L0 600 Z" fill="#000" fill-opacity="0.35"/>
    <path d="M0 490 L105 435 L220 500 L320 440 L400 485 L400 600 L0 600 Z" fill="#000" fill-opacity="0.45"/>
    <text x="200" y="515" text-anchor="middle" fill="#fff" font-family="Georgia, serif" font-size="30" font-weight="bold" letter-spacing="1">${title}</text>
    <text x="200" y="548" text-anchor="middle" fill="${accent}" font-family="Arial, sans-serif" font-size="12" letter-spacing="4">${tagline.toUpperCase()}</text>
  </svg>`
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`
}

export const initialMovies = [
  {
    id: 'inception',
    title: 'Inception',
    description: 'A skilled thief who steals corporate secrets through dream-sharing technology is given the inverse task of planting an idea into the mind of a CEO.',
    posterURL: makePoster('Inception', 'Your mind is the scene of the crime', '#101c38', '#05070f', '#8ab4f8'),
    rating: 9.0,
  },
  {
    id: 'spirited-away',
    title: 'Spirited Away',
    description: 'A young girl wanders into a world of spirits and must find the courage to save her parents and return home.',
    posterURL: makePoster('Spirited Away', 'A journey into the spirit world', '#1b3a4b', '#0a1620', '#f2b880'),
    rating: 8.6,
  },
  {
    id: 'the-dark-knight',
    title: 'The Dark Knight',
    description: 'Batman faces a criminal mastermind known as the Joker, who pushes Gotham to the edge of chaos and tests everything the hero stands for.',
    posterURL: makePoster('The Dark Knight', 'Why so serious?', '#1c1c26', '#06060a', '#6d9dc5'),
    rating: 9.0,
  },
  {
    id: 'breaking-bad',
    title: 'Breaking Bad',
    description: 'A chemistry teacher diagnosed with terminal cancer turns to manufacturing methamphetamine to secure his family’s future.',
    posterURL: makePoster('Breaking Bad', 'All bad things must come to an end', '#23422d', '#0a140d', '#a8d08d'),
    rating: 9.5,
  },
  {
    id: 'parasite',
    title: 'Parasite',
    description: 'A struggling family schemes their way into the household of a wealthy family, with consequences no one could have predicted.',
    posterURL: makePoster('Parasite', 'Act like you own the place', '#2b352a', '#0c110b', '#d8c48a'),
    rating: 8.5,
  },
  {
    id: 'stranger-things',
    title: 'Stranger Things',
    description: 'When a young boy vanishes, a small town uncovers a mystery involving secret experiments, supernatural forces, and one extraordinary girl.',
    posterURL: makePoster('Stranger Things', 'One summer can change everything', '#3a121c', '#0d050a', '#e86a58'),
    rating: 8.7,
  },
]
