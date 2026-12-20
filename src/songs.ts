import type { Group } from './types.ts'

// The song list, divided into the groups that you can pick from at the start of
// a game. Each entry is one round, and there are two kinds:
//
//   Artist + song:  artistEmojis and one `song`
//   Two songs:      no artistEmojis, and two `songs` by the same artist
//
// Every `emojis` / `artistEmojis` field takes one or two emojis.
// The group name, genre, country and year are the extra hints.
// Run `npm test` after editing to check the list.

export const groups: Group[] = [
  {
    name: 'Classic rock',
    rounds: [
      {
        artist: 'Elvis Presley', artistEmojis: '👑🎸', country: 'USA', genre: 'Rock ’n’ roll',
        song: { title: 'Blue Suede Shoes', emojis: '🔵👞', year: 1956 },
      },
      {
        artist: 'Johnny Cash', artistEmojis: '💵', country: 'USA', genre: 'Country',
        song: { title: 'Ring of Fire', emojis: '💍🔥', year: 1963 },
      },
      {
        artist: 'The Beach Boys', artistEmojis: '🏖️👦', country: 'USA', genre: 'Surf rock',
        song: { title: 'Surfin’ U.S.A.', emojis: '🏄🇺🇸', year: 1963 },
      },
      {
        artist: 'The Rolling Stones', artistEmojis: '🪨🪨', country: 'UK', genre: 'Rock',
        song: { title: 'Paint It Black', emojis: '🎨⚫', year: 1966 },
      },
      {
        artist: 'The Beatles', country: 'UK', genre: 'Rock',
        songs: [
          { title: 'Yellow Submarine', emojis: '🟡🚢', year: 1966 },
          { title: 'Here Comes the Sun', emojis: '👉☀️', year: 1969 },
        ],
      },
      {
        artist: 'The Doors', artistEmojis: '🚪🚪', country: 'USA', genre: 'Rock',
        song: { title: 'Light My Fire', emojis: '🕯️🔥', year: 1967 },
      },
      {
        artist: 'David Bowie', country: 'UK', genre: 'Rock',
        songs: [
          { title: 'Space Oddity', emojis: '🧑‍🚀🚀', year: 1969 },
          { title: 'Let’s Dance', emojis: '🕺', year: 1983 },
        ],
      },
      {
        artist: 'Deep Purple', artistEmojis: '⬇️🟣', country: 'UK', genre: 'Hard rock',
        song: { title: 'Smoke on the Water', emojis: '💨🌊', year: 1972 },
      },
      {
        artist: 'Eagles', artistEmojis: '🦅', country: 'USA', genre: 'Rock',
        song: { title: 'Hotel California', emojis: '🏨🌴', year: 1976 },
      },
      {
        artist: 'Queen', artistEmojis: '👑', country: 'UK', genre: 'Rock',
        song: { title: 'Bicycle Race', emojis: '🚲🏁', year: 1978 },
      },
      {
        artist: 'Pink Floyd', artistEmojis: '🩷', country: 'UK', genre: 'Progressive rock',
        song: { title: 'Another Brick in the Wall', emojis: '➕🧱', year: 1979 },
      },
      {
        artist: 'The Police', artistEmojis: '👮', country: 'UK', genre: 'Rock',
        song: { title: 'Message in a Bottle', emojis: '✉️🍾', year: 1979 },
      },
      {
        artist: 'AC/DC', artistEmojis: '🔌⚡', country: 'Australia', genre: 'Hard rock',
        song: { title: 'Back in Black', emojis: '🔙⚫', year: 1980 },
      },
      {
        artist: 'Europe', artistEmojis: '🇪🇺', country: 'Sweden', genre: 'Rock',
        song: { title: 'The Final Countdown', emojis: '🔚⏳', year: 1986 },
      },
      {
        artist: 'Guns N’ Roses', artistEmojis: '🔫🌹', country: 'USA', genre: 'Hard rock',
        song: { title: 'Sweet Child O’ Mine', emojis: '🍬👶', year: 1987 },
      },
      {
        artist: 'Scorpions', artistEmojis: '🦂', country: 'Germany', genre: 'Rock',
        song: { title: 'Wind of Change', emojis: '🌬️🔄', year: 1990 },
      },
    ],
  },
  {
    name: 'Disco, soul & 80s pop',
    rounds: [
      {
        artist: 'ABBA', country: 'Sweden', genre: 'Pop',
        songs: [
          { title: 'Dancing Queen', emojis: '💃👑', year: 1976 },
          { title: 'Money, Money, Money', emojis: '💰💰', year: 1976 },
        ],
      },
      {
        artist: 'Bob Marley & The Wailers', country: 'Jamaica', genre: 'Reggae',
        songs: [
          { title: 'I Shot the Sheriff', emojis: '🔫🤠', year: 1973 },
          { title: 'Three Little Birds', emojis: '3️⃣🐦', year: 1977 },
        ],
      },
      {
        artist: 'Earth, Wind & Fire', artistEmojis: '🌍🔥', country: 'USA', genre: 'Funk',
        song: { title: 'September', emojis: '🍂📅', year: 1978 },
      },
      {
        artist: 'Michael Jackson', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Thriller', emojis: '🧟🌕', year: 1982 },
          { title: 'Black or White', emojis: '⚫⚪', year: 1991 },
        ],
      },
      {
        artist: 'Culture Club', artistEmojis: '🎭♣️', country: 'UK', genre: 'Pop',
        song: { title: 'Karma Chameleon', emojis: '🦎', year: 1983 },
      },
      {
        artist: 'Prince', artistEmojis: '🤴', country: 'USA', genre: 'Pop',
        song: { title: 'Purple Rain', emojis: '🟣🌧️', year: 1984 },
      },
    ],
  },
  {
    name: 'Indie & alternative',
    rounds: [
      {
        artist: 'Red Hot Chili Peppers', artistEmojis: '🔥🌶️', country: 'USA', genre: 'Funk rock',
        song: { title: 'Under the Bridge', emojis: '👇🌉', year: 1991 },
      },
      {
        artist: 'Coldplay', country: 'UK', genre: 'Rock',
        songs: [
          { title: 'Yellow', emojis: '🟡', year: 2000 },
          { title: 'A Sky Full of Stars', emojis: '🌌⭐', year: 2014 },
        ],
      },
      {
        artist: 'The Killers', artistEmojis: '🔪', country: 'USA', genre: 'Indie rock',
        song: { title: 'Mr. Brightside', emojis: '👨☀️', year: 2003 },
      },
      {
        artist: 'Gorillaz', artistEmojis: '🦍', country: 'UK', genre: 'Alternative',
        song: { title: 'Feel Good Inc.', emojis: '😊🏢', year: 2005 },
      },
      {
        artist: 'Arctic Monkeys', artistEmojis: '🧊🐒', country: 'UK', genre: 'Indie rock',
        song: { title: 'I Bet You Look Good on the Dancefloor', emojis: '🎲🪩', year: 2005 },
      },
      {
        artist: 'Snow Patrol', artistEmojis: '❄️👮', country: 'UK', genre: 'Alternative',
        song: { title: 'Chasing Cars', emojis: '🏃🚗', year: 2006 },
      },
      {
        artist: 'Imagine Dragons', artistEmojis: '💭🐉', country: 'USA', genre: 'Pop rock',
        song: { title: 'Thunder', emojis: '🌩️', year: 2017 },
      },
    ],
  },
  {
    name: 'Modern pop & hip-hop',
    rounds: [
      {
        artist: 'Snoop Dogg', artistEmojis: '🐶', country: 'USA', genre: 'Hip-hop',
        song: { title: 'Drop It Like It’s Hot', emojis: '💧🔥', year: 2004 },
      },
      {
        artist: 'Shakira', country: 'Colombia', genre: 'Pop',
        songs: [
          { title: 'Hips Don’t Lie', emojis: '💃🤥', year: 2006 },
          { title: 'She Wolf', emojis: '👩🐺', year: 2009 },
        ],
      },
      {
        artist: 'Rihanna', country: 'Barbados', genre: 'Pop',
        songs: [
          { title: 'Umbrella', emojis: '☂️', year: 2007 },
          { title: 'Diamonds', emojis: '💎💎', year: 2012 },
        ],
      },
      {
        artist: 'Beyoncé', artistEmojis: '👸🐝', country: 'USA', genre: 'R&B',
        song: { title: 'Single Ladies', emojis: '💍💃', year: 2008 },
      },
      {
        artist: 'Lady Gaga', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Poker Face', emojis: '🃏😐', year: 2008 },
          { title: 'Bad Romance', emojis: '👎🌹', year: 2009 },
        ],
      },
      {
        artist: 'Katy Perry', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Hot n Cold', emojis: '🥵🥶', year: 2008 },
          { title: 'Firework', emojis: '🎆', year: 2010 },
        ],
      },
      {
        artist: 'Taylor Swift', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Love Story', emojis: '❤️📖', year: 2008 },
          { title: 'Blank Space', emojis: '⬜🌌', year: 2014 },
        ],
      },
      {
        artist: 'Bruno Mars', artistEmojis: '🔴🪐', country: 'USA', genre: 'Pop',
        song: { title: 'Grenade', emojis: '💣', year: 2010 },
      },
      {
        artist: 'Adele', country: 'UK', genre: 'Soul',
        songs: [
          { title: 'Set Fire to the Rain', emojis: '🔥🌧️', year: 2011 },
          { title: 'Skyfall', emojis: '☁️⬇️', year: 2012 },
        ],
      },
      {
        artist: 'Daft Punk', artistEmojis: '🤖🤖', country: 'France', genre: 'Electronic',
        song: { title: 'Get Lucky', emojis: '🍀', year: 2013 },
      },
      {
        artist: 'Eminem', artistEmojis: 'Ⓜ️Ⓜ️', country: 'USA', genre: 'Hip-hop',
        song: { title: 'Rap God', emojis: '🎤🙏', year: 2013 },
      },
      {
        artist: 'Ed Sheeran', country: 'UK', genre: 'Pop',
        songs: [
          { title: 'Shape of You', emojis: '🔺🫵', year: 2017 },
          { title: 'Castle on the Hill', emojis: '🏰⛰️', year: 2017 },
        ],
      },
      {
        artist: 'Billie Eilish', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Bad Guy', emojis: '😈👨', year: 2019 },
          { title: 'Birds of a Feather', emojis: '🐦🪶', year: 2024 },
        ],
      },
    ],
  },
  {
    name: 'Christmas',
    rounds: [
      {
        artist: 'Bing Crosby', country: 'USA', genre: 'Easy listening',
        songs: [
          { title: 'White Christmas', emojis: '⬜🎄', year: 1942 },
          { title: 'Jingle Bells', emojis: '🔔🔔', year: 1943 },
        ],
      },
      {
        artist: 'Frank Sinatra', country: 'USA', genre: 'Swing',
        songs: [
          { title: 'Let It Snow!', emojis: '👍❄️', year: 1950 },
          { title: 'Fly Me to the Moon', emojis: '✈️🌙', year: 1964 },
        ],
      },
      {
        artist: 'John Lennon', country: 'UK', genre: 'Rock',
        songs: [
          { title: 'Imagine', emojis: '💭', year: 1971 },
          { title: 'Happy Xmas (War Is Over)', emojis: '🎄🕊️', year: 1971 },
        ],
      },
      {
        artist: 'Wham!', artistEmojis: '💥', country: 'UK', genre: 'Pop',
        song: { title: 'Last Christmas', emojis: '🔙🎄', year: 1984 },
      },
      {
        artist: 'Band Aid', artistEmojis: '🎸🩹', country: 'UK', genre: 'Pop',
        song: { title: 'Do They Know It’s Christmas?', emojis: '❓🎄', year: 1984 },
      },
      {
        artist: 'Shakin’ Stevens', artistEmojis: '🫨', country: 'UK', genre: 'Pop',
        song: { title: 'Merry Christmas Everyone', emojis: '🎄👨‍👩‍👧‍👦', year: 1985 },
      },
      {
        artist: 'Chris Rea', country: 'UK', genre: 'Rock',
        songs: [
          { title: 'Driving Home for Christmas', emojis: '🚗🎄', year: 1986 },
          { title: 'The Road to Hell', emojis: '🛣️😈', year: 1989 },
        ],
      },
      {
        artist: 'Mariah Carey', country: 'USA', genre: 'Pop',
        songs: [
          { title: 'Hero', emojis: '🦸‍♀️', year: 1993 },
          { title: 'All I Want for Christmas Is You', emojis: '🎄🫵', year: 1994 },
        ],
      },
    ],
  },
]
