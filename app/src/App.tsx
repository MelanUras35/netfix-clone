import { useEffect, useMemo, useRef, useState } from 'react'
import './style.css'

type MediaType = 'movie' | 'series'

type RailItem = {
  title: string
  subtitle: string
  badge?: string
  color: string
  image: string
  trailerUrl: string
  streamingUrl: string
  type: MediaType
  genre: string
  description?: string
  info?: string
}

type HeroContent = {
  title: string
  description: string
  rating: string
  quality: string
  sound: string
  badge: string
  season: string
  runtime: string
  watching: string
  color: string
  image: string
  trailerUrl: string
  streamingUrl: string
}

type TopPick = {
  title: string
  blurb: string
  color: string
  image: string
  trailerUrl: string
  streamingUrl: string
  type: MediaType
  genre: string
  description?: string
  info?: string
}

const heroEntries: HeroContent[] = [
  {
    title: 'Dune: Part Two',
    description:
      'Paul Atreides unites with the Fremen to seek revenge against the conspirators who destroyed his family.',
    rating: 'PG-13',
    quality: '4K',
    sound: 'Dolby Atmos',
    badge: '#1 Today',
    season: 'Feature film',
    runtime: '2h 46m',
    watching: '3.1M watching now',
    color: '#1e88e5',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=Way9Dexny3w',
    streamingUrl: 'https://www.justwatch.com/us/movie/dune-part-two',
  },
  {
    title: 'Avatar: The Way of Water',
    description: 'Jake Sully and Neytiri must protect their family among the reefs of Pandora.',
    rating: 'PG-13',
    quality: '4K',
    sound: 'Dolby Atmos',
    badge: 'Top 10',
    season: 'Feature film',
    runtime: '3h 12m',
    watching: '2.2M watching now',
    color: '#00bcd4',
    image: 'https://images.unsplash.com/photo-1469474968028-56623f02e42e?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
    streamingUrl: 'https://www.justwatch.com/us/movie/avatar-the-way-of-water',
  },
  {
    title: 'House of the Dragon',
    description: 'The Targaryen civil war ignites as rival heirs claim the Iron Throne.',
    rating: 'TV-MA',
    quality: '4K',
    sound: 'Dolby Atmos',
    badge: 'New Season',
    season: 'Series',
    runtime: '1h episodes',
    watching: '1.4M watching now',
    color: '#5c6bc0',
    image: 'https://images.unsplash.com/photo-1478720568477-152d9b164e26?auto=format&fit=crop&w=1600&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=DotnJ7tTA34',
    streamingUrl: 'https://www.justwatch.com/us/tv-show/house-of-the-dragon',
  },
]

const kidHeroEntries: HeroContent[] = [
  {
    title: 'Inside Out 2',
    description: 'Riley hits teen years with a whole new set of emotions.',
    rating: 'PG',
    quality: '4K',
    sound: 'Dolby Atmos',
    badge: 'New',
    season: 'Feature film',
    runtime: '1h 36m',
    watching: '2.3M watching now',
    color: '#ff7eb6',
    image: 'https://image.tmdb.org/t/p/w1280/ui8e4sgZAwMPi3hzEO53jyBJF9B.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=LEjhY15eCx0',
    streamingUrl: 'https://www.themoviedb.org/movie/1022789-inside-out-2',
  },
  {
    title: 'Moana',
    description: 'A brave teen sails out to save her island with Maui by her side.',
    rating: 'PG',
    quality: '4K',
    sound: 'Dolby Atmos',
    badge: 'Beloved',
    season: 'Feature film',
    runtime: '1h 47m',
    watching: '1.1M watching now',
    color: '#00c2ff',
    image: 'https://image.tmdb.org/t/p/w1280/1BGdbRkqaKzOjBo12N0yc36sSc2.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=LKFuXETZUsI',
    streamingUrl: 'https://www.themoviedb.org/movie/277834-moana',
  },
  {
    title: 'Bluey',
    description: 'Bluey and Bingo turn everyday family moments into big adventures.',
    rating: 'TV-Y',
    quality: 'HD',
    sound: 'Stereo',
    badge: 'Kids',
    season: 'Series',
    runtime: '8m episodes',
    watching: '650K watching now',
    color: '#7dd0ff',
    image: 'https://image.tmdb.org/t/p/w1280/7w0X2n0QNpZK6b7NvRzQ1iSlk6l.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=BeW5GeDTgww',
    streamingUrl: 'https://www.themoviedb.org/tv/83095-bluey',
  },
]

const rails: { title: string; cta: string; items: RailItem[] }[] = [
  {
    title: 'Continue Watching',
    cta: 'Resume',
    items: [
      {
        title: 'Stranger Things',
        subtitle: 'S4 / E6 / 24m left',
        badge: 'Dolby Vision',
        color: '#ff4d67',
        image: 'https://image.tmdb.org/t/p/w500/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=mnd7sFt5c3A',
        streamingUrl: 'https://www.netflix.com/title/80057281',
        type: 'series',
        genre: 'Sci-fi',
        description: 'Friends face the Upside Down and government secrets in Hawkins.',
        info: 'S4 • 50m avg',
      },
      {
        title: 'The Witcher',
        subtitle: 'S3 / E2 / 12m in',
        badge: 'HD',
        color: '#6c5ce7',
        image: 'https://image.tmdb.org/t/p/w500/z2yahl2uefxDCl0nogcRBstwruJ.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=tjujvMkqWe4',
        streamingUrl: 'https://www.netflix.com/title/80189685',
        type: 'series',
        genre: 'Fantasy',
        description: 'Geralt, a mutated monster hunter, protects Ciri from war and magic.',
        info: 'S3 • 55m avg',
      },
      {
        title: 'Squid Game',
        subtitle: 'S1 / E7 / 9m left',
        badge: '4K',
        color: '#20c997',
        image: 'https://image.tmdb.org/t/p/w500/oaGvjBXL8C2b26lHUxqTIwvd36J.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=oqxAJKy0ii4',
        streamingUrl: 'https://www.netflix.com/title/81040344',
        type: 'series',
        genre: 'Thriller',
        description: 'Hundreds compete in deadly children’s games for a life-changing prize.',
        info: 'S1 • 55m avg',
      },
      {
        title: 'The Last of Us',
        subtitle: 'S1 / E4 / 41m left',
        badge: 'Atmos',
        color: '#ff9f1c',
        image: 'https://image.tmdb.org/t/p/w500/uKvVjHNqB5VmOrdxqAt2F7J78ED.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=uLtkt8BonwM',
        streamingUrl: 'https://www.justwatch.com/us/tv-show/the-last-of-us',
        type: 'series',
        genre: 'Drama',
        description: 'Joel and Ellie cross a ravaged America with hope and loss in tow.',
        info: 'S1 • 60m avg',
      },
      {
        title: 'Dark',
        subtitle: 'S2 / E1 / 15m left',
        badge: 'HD',
        color: '#4dd0e1',
        image: 'https://image.tmdb.org/t/p/w500/apbrbWs8M9lyOpJYU5WXrpFbk1Z.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=rrwycJ08PSA',
        streamingUrl: 'https://www.netflix.com/title/80100172',
        type: 'series',
        genre: 'Mystery',
        description: 'Time loops entangle four families in the small town of Winden.',
        info: 'S2 • 50m avg',
      },
      {
        title: 'Breaking Bad',
        subtitle: 'S4 / E9 / 18m in',
        badge: '4K',
        color: '#f43f5e',
        image: 'https://image.tmdb.org/t/p/w500/ggFHVNu6YYI5L9pCfOacjizRGt.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=HhesaQXLuRY',
        streamingUrl: 'https://www.netflix.com/title/70143836',
        type: 'series',
        genre: 'Crime',
        description: 'A chemistry teacher turns to cooking meth with a former student.',
        info: 'S5 • 47m avg',
      },
      {
        title: 'The Bear',
        subtitle: 'S2 / E4 / 8m left',
        badge: 'HD',
        color: '#f97316',
        image: 'https://image.tmdb.org/t/p/w500/wj6N3qlp0G72vr0edXv2Z1bQpxI.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=wgFws3AoIUY',
        streamingUrl: 'https://www.justwatch.com/us/tv-show/the-bear-2022',
        type: 'series',
        genre: 'Drama',
        description: 'A fine-dining chef runs his family’s sandwich shop in Chicago.',
        info: 'S2 • 30m avg',
      },
    ],
  },
  {
    title: 'Trending Now',
    cta: 'See all',
    items: [
      {
        title: 'Oppenheimer',
        subtitle: '98% Match / Thriller',
        badge: 'New',
        color: '#ff6b6b',
        image: 'https://image.tmdb.org/t/p/w500/b0Ej6fnXAP8fK75hlyi2jKqdhHz.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
        streamingUrl: 'https://www.themoviedb.org/movie/872585-oppenheimer',
        type: 'movie',
        genre: 'Thriller',
        description: 'The race to build the atomic bomb and the burden of its creator.',
        info: '2023 • 3h',
      },
      {
        title: 'Avatar: The Way of Water',
        subtitle: '97% Match / Adventure',
        badge: 'Top 10',
        color: '#845ef7',
        image: 'https://image.tmdb.org/t/p/w500/t6HIqrRAclMCA60NsSmeqe9RmNV.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=d9MyW72ELq0',
        streamingUrl: 'https://www.justwatch.com/us/movie/avatar-the-way-of-water',
        type: 'movie',
        genre: 'Adventure',
        description: 'Jake Sully protects his family among the reefs of Pandora.',
        info: '2022 • 3h 12m',
      },
      {
        title: 'Top Gun: Maverick',
        subtitle: '96% Match / Action',
        badge: 'Dolby',
        color: '#00b894',
        image: 'https://image.tmdb.org/t/p/w500/62HCnUTziyWcpDaBO2i1DX17ljH.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=giXco2jaZ_4',
        streamingUrl: 'https://www.justwatch.com/us/movie/top-gun-maverick',
        type: 'movie',
        genre: 'Action',
        description: 'Maverick trains a new squad for a near-impossible mission.',
        info: '2022 • 2h 11m',
      },
      {
        title: 'Across the Spider-Verse',
        subtitle: '94% Match / Animation',
        badge: 'HD',
        color: '#f8c291',
        image: 'https://image.tmdb.org/t/p/w500/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=cqGjhVJWtEg',
        streamingUrl: 'https://www.themoviedb.org/movie/569094-spider-man-across-the-spider-verse',
        type: 'movie',
        genre: 'Animation',
        description: 'Miles and Gwen team up across the multiverse.',
        info: '2023 • 2h 20m',
      },
      {
        title: 'The Batman',
        subtitle: '92% Match / Crime',
        badge: 'New',
        color: '#ff8c42',
        image: 'https://image.tmdb.org/t/p/w500/74xTEgt7R36Fpooo50r9T25onhq.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=mqqft2x_Aa4',
        streamingUrl: 'https://www.justwatch.com/us/movie/the-batman-2022',
        type: 'movie',
        genre: 'Crime',
        description: 'Batman hunts a sadistic killer in a corrupt Gotham.',
        info: '2022 • 2h 56m',
      },
      {
        title: 'House of the Dragon',
        subtitle: '95% Match / Fantasy',
        badge: 'Dolby Vision',
        color: '#e67e22',
        image: 'https://image.tmdb.org/t/p/w780/7Cv5rG8zQeg2C1lQ0AyJcDC0x7P.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=DotnJ7tTA34',
        streamingUrl: 'https://www.justwatch.com/us/tv-show/house-of-the-dragon',
        type: 'series',
        genre: 'Fantasy',
        description: 'The Dance of the Dragons begins as Targaryen heirs clash.',
        info: 'S2 • 1h avg',
      },
      {
        title: 'The Crown',
        subtitle: '93% Match / Drama',
        badge: '4K',
        color: '#9b59b6',
        image: 'https://image.tmdb.org/t/p/w780/el9HXFHquB2h2DZV7K7mJrHLe7w.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=JWtnJjn6ng0',
        streamingUrl: 'https://www.netflix.com/title/80025678',
        type: 'series',
        genre: 'Drama',
        description: 'The reign of Queen Elizabeth II across decades of change.',
        info: 'S6 • 55m avg',
      },
      {
        title: 'John Wick: Chapter 4',
        subtitle: '95% Match / Action',
        badge: '4K',
        color: '#16a085',
        image: 'https://image.tmdb.org/t/p/w500/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=qEVUtrk8_B4',
        streamingUrl: 'https://www.justwatch.com/us/movie/john-wick-chapter-4',
        type: 'movie',
        genre: 'Action',
        description: 'John Wick challenges the High Table on a global gauntlet.',
        info: '2023 • 2h 49m',
      },
      {
        title: 'The Boys',
        subtitle: 'S4 / Trailer',
        badge: 'HD',
        color: '#ff4757',
        image: 'https://image.tmdb.org/t/p/w500/stTEycfG9928HYGEISBFaG1ngjM.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=M1bhOaLV4FU',
        streamingUrl: 'https://www.primevideo.com/detail/0L45DL49Z6DD9OS6YQ2CXBO4ZO',
        type: 'series',
        genre: 'Superhero',
        description: 'A rough superhero squad keeps corrupt supes in check.',
        info: 'S4 • 55m avg',
      },
      {
        title: 'Foundation',
        subtitle: 'S2 / Trailer',
        badge: 'Dolby Vision',
        color: '#1e90ff',
        image: 'https://image.tmdb.org/t/p/w500/v9IawBt8avDsO2KsrVpO2zeAeug.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=X4QYV5GTz7c',
        streamingUrl: 'https://tv.apple.com/show/foundation/umc.cmc.5983fipzqbicvrve4s4mj9m0d',
        type: 'series',
        genre: 'Sci-fi',
        description: 'Psychohistory predicts the fall of empire; a plan spans centuries.',
        info: 'S2 • 55m avg',
      },
    ],
  },
  {
    title: 'Because you watched Heist',
    cta: 'Curated',
    items: [
      {
        title: 'Money Heist',
        subtitle: 'S3 / E5 / 20m in',
        badge: 'Limited',
        color: '#22d3ee',
        image: 'https://image.tmdb.org/t/p/w500/Mo0FP1GxALVPJlFWqr6CFSB2dVF.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=To_kVMMu-Ls',
        streamingUrl: 'https://www.netflix.com/title/80192098',
        type: 'series',
        genre: 'Crime',
        description: 'The Professor leads a daring heist on the Royal Mint of Spain.',
        info: 'S3 • 50m avg',
      },
      {
        title: 'Lupin',
        subtitle: 'S2 / E3 / 14m left',
        badge: 'HD',
        color: '#1abc9c',
        image: 'https://image.tmdb.org/t/p/w500/sgxawbFB5Vi5OkPWQLNfl3dvkNJ.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=ga0iTWXCGa0',
        streamingUrl: 'https://www.netflix.com/title/80994082',
        type: 'series',
        genre: 'Mystery',
        description: 'Assane Diop channels Arsène Lupin to avenge his father.',
        info: 'S2 • 45m avg',
      },
      {
        title: 'Baby Driver',
        subtitle: '97% Match / Film',
        badge: '4K',
        color: '#fbcfe8',
        image: 'https://image.tmdb.org/t/p/w500/rMnL05Ds0uaz8SLMojF5N7er50b.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=zTvJJnoWIPk',
        streamingUrl: 'https://www.justwatch.com/us/movie/baby-driver',
        type: 'movie',
        genre: 'Action',
        description: 'A getaway driver looks for a way out after one last job.',
        info: '2017 • 1h 52m',
      },
      {
        title: 'Inside Man',
        subtitle: '92% Match / Film',
        badge: 'HD',
        color: '#a3e635',
        image: 'https://image.tmdb.org/t/p/w500/lB5U1mUaHs7S8qGamd0p5QkKIUu.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=4E3p0hNnWCA',
        streamingUrl: 'https://www.justwatch.com/us/movie/inside-man',
        type: 'movie',
        genre: 'Crime',
        description: 'A perfect bank heist unravels in a tense hostage standoff.',
        info: '2006 • 2h 9m',
      },
      {
        title: 'Heat',
        subtitle: '94% Match / Film',
        badge: 'New',
        color: '#f472b6',
        image: 'https://image.tmdb.org/t/p/w500/c5dA7ku8jYR6iNS6XETKvL3zr0c.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=0xbBLJ1WGwQ',
        streamingUrl: 'https://www.justwatch.com/us/movie/heat',
        type: 'movie',
        genre: 'Crime',
        description: 'A master thief and an obsessive cop collide in Los Angeles.',
        info: '1995 • 2h 50m',
      },
      {
        title: "Ocean's Eleven",
        subtitle: '90% Match / Film',
        badge: 'Top 10',
        color: '#38bdf8',
        image: 'https://image.tmdb.org/t/p/w500/f8n4tolQWMj7ap0F448Kh9rdPVB.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=imm6OR605UI',
        streamingUrl: 'https://www.justwatch.com/us/movie/oceans-eleven-2001',
        type: 'movie',
        genre: 'Heist',
        description: 'Danny Ocean assembles a crew to rob three Vegas casinos.',
        info: '2001 • 1h 56m',
      },
      {
        title: 'Baby Driver 2 (Wishlist)',
        subtitle: 'Wishlist',
        badge: 'Notify',
        color: '#e91e63',
        image: 'https://image.tmdb.org/t/p/w500/rMnL05Ds0uaz8SLMojF5N7er50b.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=zTvJJnoWIPk',
        streamingUrl: 'https://www.justwatch.com/us/movie/baby-driver',
        type: 'movie',
        genre: 'Action',
        description: 'Wishlist entry for a potential sequel.',
        info: 'Wishlist',
      },
    ],
  },
]

const kidRails: { title: string; cta: string; items: RailItem[] }[] = [
  {
    title: 'Laugh & Learn',
    cta: 'Play',
    items: [
      {
        title: 'Bluey',
        subtitle: 'S3 / 8m avg',
        badge: 'Kids',
        color: '#7dd0ff',
        image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=BeW5GeDTgww',
        streamingUrl: 'https://www.themoviedb.org/tv/83095-bluey',
        type: 'series',
        genre: 'Kids',
        description: 'Bluey and Bingo make magic out of daily life.',
        info: 'S3 • 8m',
      },
      {
        title: 'Paw Patrol',
        subtitle: 'S9 / 12m avg',
        badge: 'HD',
        color: '#ffcc00',
        image: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=LRMTr2VZcr8',
        streamingUrl: 'https://www.themoviedb.org/tv/60574-paw-patrol',
        type: 'series',
        genre: 'Kids',
        description: 'Ryder and pups save Adventure Bay with teamwork.',
        info: 'S9 • 12m',
      },
      {
        title: 'Peppa Pig',
        subtitle: 'S7 / 5m avg',
        badge: 'Kids',
        color: '#ff7eb6',
        image: 'https://images.unsplash.com/photo-1508057198894-247b23fe5ade?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=fbo1-BW6Nn8',
        streamingUrl: 'https://www.themoviedb.org/tv/6691-peppa-pig',
        type: 'series',
        genre: 'Kids',
        description: 'Peppa loves muddy puddles and family fun.',
        info: 'S7 • 5m',
      },
      {
        title: 'Octonauts',
        subtitle: 'S4 / 11m avg',
        badge: 'HD',
        color: '#00c2ff',
        image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=OINJ1QsI6MM',
        streamingUrl: 'https://www.themoviedb.org/tv/41753-the-octonauts',
        type: 'series',
        genre: 'Kids',
        description: 'Creature rescues under the sea with the Octopod crew.',
        info: 'S4 • 11m',
      },
      {
        title: 'Carmen Sandiego',
        subtitle: 'S2 / 24m avg',
        badge: 'HD',
        color: '#ff7043',
        image: 'https://images.unsplash.com/photo-1529626455594-4ff0802cfb7e?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=ScOMpi7PRuo',
        streamingUrl: 'https://www.themoviedb.org/tv/87108-carmen-sandiego',
        type: 'series',
        genre: 'Adventure',
        description: 'A globetrotting thief steals from villains to do good.',
        info: 'S2 • 24m',
      },
    ],
  },
  {
    title: 'Family Movie Night',
    cta: 'Cozy',
    items: [
      {
        title: 'Inside Out 2',
        subtitle: '98% Fun / Animation',
        badge: 'New',
        color: '#ff7eb6',
        image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=LEjhY15eCx0',
        streamingUrl: 'https://www.themoviedb.org/movie/1022789-inside-out-2',
        type: 'movie',
        genre: 'Animation',
        description: 'New emotions arrive as Riley becomes a teen.',
        info: '2024 • 1h 36m',
      },
      {
        title: 'Moana',
        subtitle: '96% Fun / Adventure',
        badge: '4K',
        color: '#00c2ff',
        image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=LKFuXETZUsI',
        streamingUrl: 'https://www.themoviedb.org/movie/277834-moana',
        type: 'movie',
        genre: 'Adventure',
        description: 'Moana voyages to restore the heart of Te Fiti.',
        info: '2016 • 1h 47m',
      },
      {
        title: 'Finding Nemo',
        subtitle: '95% Fun / Animation',
        badge: 'HD',
        color: '#4dd0e1',
        image: 'https://images.unsplash.com/photo-1501004318641-b39e6451bec6?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=wZdpNglLbt8',
        streamingUrl: 'https://www.themoviedb.org/movie/12-finding-nemo',
        type: 'movie',
        genre: 'Animation',
        description: 'Marlin and Dory search the ocean for Nemo.',
        info: '2003 • 1h 40m',
      },
      {
        title: 'Toy Story 4',
        subtitle: '94% Fun / Animation',
        badge: 'HD',
        color: '#ffcc00',
        image: 'https://images.unsplash.com/photo-1504274066651-8d31a536b11a?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=wmiIUN-7qhE',
        streamingUrl: 'https://www.themoviedb.org/movie/301528-toy-story-4',
        type: 'movie',
        genre: 'Animation',
        description: 'Woody and friends meet Forky on a road trip.',
        info: '2019 • 1h 40m',
      },
      {
        title: 'The Mitchells vs The Machines',
        subtitle: '93% Fun / Animation',
        badge: 'HD',
        color: '#ff8c42',
        image: 'https://images.unsplash.com/photo-1470246973918-29a93221c455?auto=format&fit=crop&w=800&q=80',
        trailerUrl: 'https://www.youtube.com/watch?v=_ak5dFt8Ar0',
        streamingUrl: 'https://www.themoviedb.org/movie/501929-the-mitchells-vs-the-machines',
        type: 'movie',
        genre: 'Animation',
        description: 'A quirky family fights a robot uprising on a road trip.',
        info: '2021 • 1h 54m',
      },
    ],
  },
  {
    title: 'Superheroes & Action',
    cta: 'Jump in',
    items: [
      {
        title: 'Spider-Man: Into the Spider-Verse',
        subtitle: '97% Fun / Animation',
        badge: '4K',
        color: '#ff6b6b',
        image: 'https://image.tmdb.org/t/p/w500/iiZZdoQBEYBv6id8su7ImL0oCbD.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=tg52up16eq0',
        streamingUrl: 'https://www.themoviedb.org/movie/324857-spider-man-into-the-spider-verse',
        type: 'movie',
        genre: 'Animation',
        description: 'Miles Morales discovers a multiverse of Spider-people.',
        info: '2018 • 1h 57m',
      },
      {
        title: 'Big Hero 6',
        subtitle: '95% Fun / Animation',
        badge: 'HD',
        color: '#ff5252',
        image: 'https://image.tmdb.org/t/p/w500/2mxS4wUimwlLmI1xp6QW6NSU361.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=z3biFxZIJOQ',
        streamingUrl: 'https://www.themoviedb.org/movie/177572-big-hero-6',
        type: 'movie',
        genre: 'Animation',
        description: 'Hiro and Baymax team up to save San Fransokyo.',
        info: '2014 • 1h 42m',
      },
      {
        title: 'How to Train Your Dragon',
        subtitle: '96% Fun / Adventure',
        badge: 'HD',
        color: '#00b894',
        image: 'https://image.tmdb.org/t/p/w500/ygGmAO60t8GyqUo9xYeYxSZAR3b.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=ODePHkWSg-U',
        streamingUrl: 'https://www.themoviedb.org/movie/10191-how-to-train-your-dragon',
        type: 'movie',
        genre: 'Adventure',
        description: 'Hiccup befriends a dragon and changes Berk forever.',
        info: '2010 • 1h 38m',
      },
      {
        title: 'Luca',
        subtitle: '93% Fun / Animation',
        badge: 'HD',
        color: '#4dd0e1',
        image: 'https://image.tmdb.org/t/p/w500/jTswp6KyDYKtvC52GbHagrZbGvD.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=mYfJxlgR2jw',
        streamingUrl: 'https://www.themoviedb.org/movie/508943-luca',
        type: 'movie',
        genre: 'Animation',
        description: 'Sea monster friends explore a seaside town in Italy.',
        info: '2021 • 1h 35m',
      },
      {
        title: 'The Incredibles',
        subtitle: '95% Fun / Action',
        badge: 'HD',
        color: '#ff7043',
        image: 'https://image.tmdb.org/t/p/w500/2LqaLgk4Z226KkgPJuiOQ58wvrm.jpg',
        trailerUrl: 'https://www.youtube.com/watch?v=-UaGUdNJdRQ',
        streamingUrl: 'https://www.themoviedb.org/movie/9806-the-incredibles',
        type: 'movie',
        genre: 'Action',
        description: 'A superhero family comes out of hiding to save the world.',
        info: '2004 • 1h 55m',
      },
    ],
  },
]

const topPicks: TopPick[] = [
  {
    title: 'Dune: Part Two',
    blurb: 'Fremen unite behind Paul for the fate of Arrakis.',
    color: '#ff5f6d',
    image: heroEntries[0].image,
    trailerUrl: heroEntries[0].trailerUrl,
    streamingUrl: heroEntries[0].streamingUrl,
    type: 'movie',
    genre: 'Sci-fi',
    description: 'Paul and Chani wage war against the Harkonnens on Arrakis.',
    info: '2024 • 2h 46m',
  },
  {
    title: 'Oppenheimer',
    blurb: 'The race to build the atomic bomb.',
    color: '#18a0fb',
    image: 'https://image.tmdb.org/t/p/w780/b0Ej6fnXAP8fK75hlyi2jKqdhHz.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=uYPbbksJxIg',
    streamingUrl: 'https://www.justwatch.com/us/movie/oppenheimer-2023',
    type: 'movie',
    genre: 'Thriller',
    description: 'The race to build the atomic bomb and its fallout.',
    info: '2023 • 3h',
  },
  {
    title: 'Across the Spider-Verse',
    blurb: 'Miles and Gwen leap across the multiverse.',
    color: '#8b5cf6',
    image: 'https://image.tmdb.org/t/p/w780/8Vt6mWEReuy4Of61Lnj5Xj704m8.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=cqGjhVJWtEg',
    streamingUrl: 'https://www.justwatch.com/us/movie/spider-man-across-the-spider-verse-2023',
    type: 'movie',
    genre: 'Animation',
    description: 'Miles swings across universes to save his friends.',
    info: '2023 • 2h 20m',
  },
  {
    title: 'Stranger Things',
    blurb: 'The Upside Down gets louder.',
    color: '#ff4d67',
    image: 'https://image.tmdb.org/t/p/w780/56v2KjBlU4XaOv9rVYEQypROD7P.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=mnd7sFt5c3A',
    streamingUrl: 'https://www.netflix.com/title/80057281',
    type: 'series',
    genre: 'Sci-fi',
    description: 'Kids and teens fight supernatural horrors in Hawkins.',
    info: 'S4 • 50m avg',
  },
  {
    title: 'John Wick: Chapter 4',
    blurb: 'Baba Yaga faces the High Table.',
    color: '#16a085',
    image: 'https://image.tmdb.org/t/p/w780/vZloFAK7NmvMGKE7VkF5UHaz0I.jpg',
    trailerUrl: 'https://www.youtube.com/watch?v=qEVUtrk8_B4',
    streamingUrl: 'https://www.justwatch.com/us/movie/john-wick-chapter-4',
    type: 'movie',
    genre: 'Action',
    description: 'John Wick takes on the Table from New York to Paris.',
    info: '2023 • 2h 49m',
  },
]

const kidTopPicks: TopPick[] = [
  {
    title: 'Inside Out 2',
    blurb: 'New emotions join Riley’s mind.',
    color: '#ff7eb6',
    image: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?auto=format&fit=crop&w=900&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=LEjhY15eCx0',
    streamingUrl: 'https://www.themoviedb.org/movie/1022789-inside-out-2',
    type: 'movie',
    genre: 'Animation',
    description: 'Riley hits teen years with a whole new set of emotions.',
    info: '2024 • 1h 36m',
  },
  {
    title: 'Moana',
    blurb: 'Sail beyond the reef.',
    color: '#00c2ff',
    image: 'https://images.unsplash.com/photo-1505761671935-60b3a7427bad?auto=format&fit=crop&w=900&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=LKFuXETZUsI',
    streamingUrl: 'https://www.themoviedb.org/movie/277834-moana',
    type: 'movie',
    genre: 'Adventure',
    description: 'Moana voyages to restore the heart of Te Fiti.',
    info: '2016 • 1h 47m',
  },
  {
    title: 'Bluey',
    blurb: 'Family play time.',
    color: '#7dd0ff',
    image: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=900&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=BeW5GeDTgww',
    streamingUrl: 'https://www.themoviedb.org/tv/83095-bluey',
    type: 'series',
    genre: 'Kids',
    description: 'Bluey and Bingo make adventures from the everyday.',
    info: 'S3 • 8m avg',
  },
  {
    title: 'Spider-Verse',
    blurb: 'Miles meets other Spideys.',
    color: '#ff6b6b',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=80',
    trailerUrl: 'https://www.youtube.com/watch?v=tg52up16eq0',
    streamingUrl: 'https://www.themoviedb.org/movie/324857-spider-man-into-the-spider-verse',
    type: 'movie',
    genre: 'Animation',
    description: 'Miles Morales discovers a multiverse of Spider-people.',
    info: '2018 • 1h 57m',
  },
]

export function App() {
  const heroRef = useRef<HTMLElement | null>(null)
  const continueRef = useRef<HTMLDivElement | null>(null)
  const trendingRef = useRef<HTMLDivElement | null>(null)
  const picksRef = useRef<HTMLElement | null>(null)
  const filtersRef = useRef<HTMLDivElement | null>(null)
  const searchInputRef = useRef<HTMLInputElement | null>(null)
  const [toast, setToast] = useState('')
  const [filterType, setFilterType] = useState<MediaType | 'all'>('all')
  const [query, setQuery] = useState('')
  const [heroIndex, setHeroIndex] = useState(0)
  const [selected, setSelected] = useState<(RailItem | TopPick) | null>(null)
  const [genreFilter, setGenreFilter] = useState<string>('all')
  const [isKids, setIsKids] = useState(false)
  const [myList, setMyList] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem('urix:list')
      return saved ? JSON.parse(saved) : []
    } catch {
      return []
    }
  })

  const showToast = (message: string) => {
    setToast(message)
    window.clearTimeout((showToast as any)._t)
    ;(showToast as any)._t = window.setTimeout(() => setToast(''), 1800)
  }

  const scrollTo = (ref: React.RefObject<HTMLElement | HTMLDivElement | null>) => {
    ref.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })
  }

  const openLink = (url: string, message: string) => {
    window.open(url, '_blank', 'noreferrer')
    showToast(message)
  }

  const matches = (item: { title: string; subtitle?: string; blurb?: string; type: MediaType; genre?: string }) => {
    const typeOk = filterType === 'all' ? true : item.type === filterType
    const genreOk = genreFilter === 'all' ? true : item.genre === genreFilter
    const q = query.trim().toLowerCase()
    const text = `${item.title} ${item.subtitle ?? ''} ${item.genre ?? ''}`.toLowerCase()
    const searchOk = q === '' ? true : text.includes(q)
    return typeOk && genreOk && searchOk
  }

  const filteredRails = useMemo(() => {
    const sourceRails = isKids ? kidRails : rails
    return sourceRails.map((rail) => ({
      ...rail,
      items: rail.items.filter(matches),
    }))
  }, [filterType, genreFilter, query, isKids])

  const filteredPicks = useMemo(
    () => (isKids ? kidTopPicks : topPicks).filter(matches),
    [filterType, genreFilter, query, isKids],
  )

  const genres = useMemo(() => {
    const set = new Set<string>()
    const sourceRails = isKids ? kidRails : rails
    const sourcePicks = isKids ? kidTopPicks : topPicks
    sourceRails.forEach((r) => r.items.forEach((i) => set.add(i.genre)))
    sourcePicks.forEach((i) => set.add(i.genre))
    return ['all', ...Array.from(set).sort()]
  }, [isKids])

  useEffect(() => {
    const timer = window.setInterval(() => {
      const list = isKids ? kidHeroEntries : heroEntries
      setHeroIndex((i) => (i + 1) % list.length)
    }, 7000)
    return () => window.clearInterval(timer)
  }, [isKids])

  useEffect(() => {
    setHeroIndex(0)
    setSelected(null)
  }, [isKids])

  useEffect(() => {
    try {
      localStorage.setItem('urix:list', JSON.stringify(myList))
    } catch {
      // ignore persistence errors
    }
  }, [myList])

  const heroList = isKids ? kidHeroEntries : heroEntries
  const hero = heroList[heroIndex]
  const dayLabel = new Intl.DateTimeFormat('en', { weekday: 'long' }).format(new Date())

  return (
    <div className={`page ${isKids ? 'kids' : ''}`}>
      <div className="ambient ambient-left" />
      <div className="ambient ambient-right" />

      <header className="nav">
        <div className="brand">
          <span className="brand-mark">U</span>
          <span className="brand-name">{isKids ? 'Urix Kids' : 'Urix'}</span>
        </div>
        <div className="nav-links">
          <button className="ghost" onClick={() => scrollTo(heroRef)}>
            Browse
          </button>
          <button className="ghost" onClick={() => scrollTo(trendingRef)}>
            Series
          </button>
          <button className="ghost" onClick={() => scrollTo(picksRef)}>
            Movies
          </button>
          <button className="ghost" onClick={() => showToast('Opening your list...')}>
            My List
          </button>
        </div>
        <div className="nav-actions">
          <button
            className="chip"
            onClick={() => {
              setIsKids((v) => !v)
              showToast(!isKids ? 'Kids site on' : 'Back to main site')
            }}
          >
            {isKids ? 'Main Site' : 'Kids Site'}
          </button>
          <button
            className="icon"
            onClick={() => {
              scrollTo(filtersRef)
              searchInputRef.current?.focus()
              showToast('Search ready')
            }}
          >
            Search
          </button>
          <button className="avatar" onClick={() => showToast('Profile switcher opened')}>
            JL
          </button>
        </div>
      </header>

      <section className="hero" ref={heroRef}>
        <div className="hero-copy">
          <div className="pill">New this week • {dayLabel}</div>
          <h1>{hero.title}</h1>
          <p className="tagline">{hero.description}</p>
          <div className="meta">
            <span className="match">97% Match</span>
            <span className="badge">{hero.rating}</span>
            <span className="badge badge-outline">{hero.quality}</span>
            <span className="badge badge-outline">{hero.sound}</span>
          </div>
          <div className="actions">
            <button className="btn primary" onClick={() => openLink(hero.trailerUrl, 'Opening trailer...')}>
              Watch trailer
            </button>
            <button className="btn ghost" onClick={() => openLink(hero.streamingUrl, 'Where to watch')}>
              Where to watch
            </button>
          </div>
          <div className="tags">
            {(isKids ? ['Family', 'Animation', 'Fun'] : ['Sci-fi', 'Adventure', 'Epic', 'Feature film']).map((tag) => (
              <span key={tag} className="tag">
                {tag}
              </span>
            ))}
          </div>
        </div>
        <div className="hero-visual">
          <div className="hero-card">
            <div className="card-top">
              <div className="badge red">{hero.badge}</div>
              <div className="bubble">{hero.season}</div>
            </div>
            <div className="hero-art" style={{ backgroundImage: makeGradient(hero.color, hero.image) }} />
            <div className="card-footer">
              <div>
                <p className="subtitle">{hero.runtime}</p>
                <p className="subtitle dim">{hero.watching}</p>
              </div>
              <button className="ghost small" onClick={() => openLink(hero.streamingUrl, 'Added to list')}>
                Add +
              </button>
            </div>
          </div>
        </div>
      </section>

      <section className="filters" ref={filtersRef}>
        <div className="filter-buttons">
          {(['all', 'movie', 'series'] as const).map((type) => (
            <button
              key={type}
              className={`chip ${filterType === type ? 'active' : ''}`}
              onClick={() => setFilterType(type)}
            >
              {type === 'all' ? 'All' : type === 'movie' ? 'Movies' : 'Series'}
            </button>
          ))}
        </div>
        <div className="filter-buttons">
          {genres.map((g) => (
            <button key={g} className={`chip ${genreFilter === g ? 'active' : ''}`} onClick={() => setGenreFilter(g)}>
              {g === 'all' ? 'All genres' : g}
            </button>
          ))}
        </div>
        <div className="search-box">
          <input
            ref={searchInputRef}
            className="search"
            type="text"
            placeholder="Search for a film or series..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          {query && (
            <button className="clear" onClick={() => setQuery('')}>
              Clear
            </button>
          )}
        </div>
      </section>

      <section className="rail-grid">
        {filteredRails.map((rail) => (
          <div key={rail.title} className="rail" ref={rail.title === 'Trending Now' ? trendingRef : rail.title === 'Continue Watching' ? continueRef : undefined}>
            <div className="rail-head">
              <div>
                <p className="eyebrow">{rail.cta}</p>
                <h2>{rail.title}</h2>
              </div>
                <button className="ghost" onClick={() => showToast(`${rail.title} • View all`)}>
                  View all
                </button>
              </div>
            {rail.items.length === 0 ? (
              <p className="empty">No titles match your filters.</p>
            ) : (
              <div className="rail-track">
                {rail.items.map((item) => (
                  <article
                    key={item.title}
                    className="tile"
                    style={{ backgroundImage: makeGradient(item.color, item.image) }}
                    onClick={() => setSelected(item)}
                  >
                    <div className="tile-top">
                      <span className="tile-badge">{item.badge ?? 'HD'}</span>
                    </div>
                    <div className="tile-body">
                      <p className="tile-title">
                        {item.title}
                        {myList.includes(item.title) && <span className="pill pill-small">In My List</span>}
                      </p>
                      <p className="tile-subtitle">{item.subtitle}</p>
                    </div>
                    <div className="tile-actions">
                      <button
                        className="mini-btn primary"
                        onClick={(e) => {
                          e.stopPropagation()
                          openLink(item.streamingUrl, `Opening ${item.title}`)
                        }}
                      >
                        Stream
                      </button>
                      <button
                        className="mini-btn ghost"
                        onClick={(e) => {
                          e.stopPropagation()
                          openLink(item.trailerUrl, 'Opening trailer...')
                        }}
                      >
                        Trailer
                      </button>
                    </div>
                  </article>
                ))}
              </div>
            )}
          </div>
        ))}
      </section>

      <section className="top-picks" ref={picksRef}>
        <div>
          <p className="eyebrow">Handpicked</p>
          <h2>Tonight's Top Picks</h2>
        </div>
        {filteredPicks.length === 0 ? (
          <p className="empty">No picks match your filters.</p>
        ) : (
          <div className="top-cards">
            {filteredPicks.map((pick, index) => (
              <div
                key={pick.title}
                className="top-card"
                style={{ backgroundImage: makeGradient(pick.color, pick.image, true) }}
                onClick={() => setSelected(pick)}
              >
                <div className="top-rank">{index + 1}</div>
                <div>
                      <p className="tile-title">
                        {pick.title}
                        {myList.includes(pick.title) && <span className="pill pill-small">In My List</span>}
                      </p>
                  <p className="tile-subtitle">{pick.blurb}</p>
                </div>
                <div className="tile-actions top-actions">
                  <button
                    className="mini-btn primary"
                    onClick={(e) => {
                      e.stopPropagation()
                      openLink(pick.streamingUrl, `Opening ${pick.title}`)
                    }}
                  >
                    Stream
                  </button>
                  <button
                    className="mini-btn ghost"
                    onClick={(e) => {
                      e.stopPropagation()
                      openLink(pick.trailerUrl, 'Opening trailer...')
                    }}
                  >
                    Trailer
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {toast && <div className="toast">{toast}</div>}

      {selected && (
        <div className="modal" onClick={() => setSelected(null)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
            <div className="modal-media" style={{ backgroundImage: makeGradient(selected.color, selected.image, true) }}>
              <div className="modal-badge">{selected.type === 'movie' ? 'Film' : 'Series'}</div>
            </div>
            <div className="modal-body">
              <div className="modal-head">
                <div>
                  <p className="eyebrow">{selected.genre}</p>
                  <h3>{selected.title}</h3>
                  <p className="modal-subtitle">{'subtitle' in selected ? selected.subtitle ?? selected.info ?? '' : selected.info ?? ''}</p>
                </div>
                <button className="ghost" onClick={() => setSelected(null)}>
                  Close
                </button>
              </div>
              <p className="modal-description">{selected.description ?? 'No description available yet.'}</p>
              <div className="modal-actions">
                <button
                  className="btn primary"
                  onClick={() => openLink(selected.streamingUrl, 'Opening stream link')}
                >
                  Stream
                </button>
                <button className="btn ghost" onClick={() => openLink(selected.trailerUrl, 'Opening trailer...')}>
                  Trailer
                </button>
                <button
                  className="ghost"
                  onClick={() => {
                    setMyList((prev) => {
                      const exists = prev.includes(selected.title)
                      const next = exists ? prev : [...prev, selected.title]
                      showToast(exists ? 'Already in My List' : 'Added to My List')
                      return next
                    })
                  }}
                >
                  {myList.includes(selected.title) ? 'In My List' : 'Add to My List'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}

function makeGradient(color: string, image?: string, isWide = false) {
  const overlay = isWide ? 'rgba(0,0,0,0.55)' : 'rgba(0,0,0,0.38)'
  const base = `linear-gradient(135deg, ${overlay} 0%, ${overlay} 35%, ${color} 100%)`
  return image ? `${base}, url(${image})` : base
}

export default App
