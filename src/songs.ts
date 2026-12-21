import type { Group } from './types.ts'

// The song list, divided into the groups that you can pick from at the start of
// a game. Each entry is one round, and there are two kinds:
//
//   Artist + song:  artistEmojis and one `song`
//   Two songs:      no artistEmojis, and two `songs` by the same artist
//
// Every `emojis` / `artistEmojis` field takes one or two emojis.
// `hints` lists up to 5 extra hints, shown one by one in that order; the
// artist's name always comes after the last one.
// `difficulty` runs from 1 (easy) to 9 (hard): easier rounds tend to come first.
// Run `npm test` after editing to check the list.

export const groups: Group[] = [
  {
    name: 'Classic rock',
    rounds: [
      {
        artist: 'Elvis Presley', artistEmojis: '👑🎸', difficulty: 3, hints: ['EN', 'Rock ’n’ roll', '1956', 'USA'],
        song: { title: 'Blue Suede Shoes', emojis: '🔵👞' },
      },
      {
        artist: 'Johnny Cash', artistEmojis: '💵', difficulty: 4, hints: ['EN', 'Country', '1963', 'USA'],
        song: { title: 'Ring of Fire', emojis: '💍🔥' },
      },
      {
        artist: 'The Beach Boys', artistEmojis: '🏖️👦', difficulty: 3, hints: ['EN', 'Surf rock', '1963', 'USA'],
        song: { title: 'Surfin’ U.S.A.', emojis: '🏄🇺🇸' },
      },
      {
        artist: 'The Rolling Stones', artistEmojis: '🪨🪨', difficulty: 7, hints: ['EN', 'Rock', '1966', 'UK'],
        song: { title: 'Paint It Black', emojis: '🎨⚫' },
      },
      {
        artist: 'The Beatles', difficulty: 9, hints: ['EN', 'Rock', '1966 & 1969', 'UK'],
        songs: [
          { title: 'Yellow Submarine', emojis: '🟡🚢' },
          { title: 'Here Comes the Sun', emojis: '👉☀️' },
        ],
      },
      {
        artist: 'The Doors', artistEmojis: '🚪🚪', difficulty: 6, hints: ['EN', 'Rock', '1967', 'USA'],
        song: { title: 'Light My Fire', emojis: '🕯️🔥' },
      },
      {
        artist: 'David Bowie', difficulty: 7, hints: ['EN', 'Rock', '1969 & 1983', 'UK'],
        songs: [
          { title: 'Space Oddity', emojis: '🧑‍🚀🚀' },
          { title: 'Let’s Dance', emojis: '🕺' },
        ],
      },
      {
        artist: 'Deep Purple', artistEmojis: '⬇️🟣', difficulty: 9, hints: ['EN', 'Hard rock', '1972', 'UK'],
        song: { title: 'Smoke on the Water', emojis: '💨🌊' },
      },
      {
        artist: 'Eagles', artistEmojis: '🦅', difficulty: 8, hints: ['EN', 'Rock', '1976', 'USA'],
        song: { title: 'Hotel California', emojis: '🏨🌴' },
      },
      {
        artist: 'Queen', artistEmojis: '👑', difficulty: 4, hints: ['EN', 'Rock', '1978', 'UK'],
        song: { title: 'Bicycle Race', emojis: '🚲🏁' },
      },
      {
        artist: 'Pink Floyd', artistEmojis: '🩷', difficulty: 8, hints: ['EN', 'Progressive rock', '1979', 'UK'],
        song: { title: 'Another Brick in the Wall', emojis: '➕🧱' },
      },
      {
        artist: 'The Police', artistEmojis: '👮', difficulty: 9, hints: ['EN', 'Rock', '1979', 'UK'],
        song: { title: 'Message in a Bottle', emojis: '✉️🍾' },
      },
      {
        artist: 'AC/DC', artistEmojis: '🔌⚡', difficulty: 3, hints: ['EN', 'Hard rock', '1980', 'Australia'],
        song: { title: 'Back in Black', emojis: '🔙⚫' },
      },
      {
        artist: 'Europe', artistEmojis: '🇪🇺', difficulty: 7, hints: ['EN', 'Rock', '1986', 'Sweden'],
        song: { title: 'The Final Countdown', emojis: '🔚⏳' },
      },
      {
        artist: 'Guns N’ Roses', artistEmojis: '🔫🌹', difficulty: 5, hints: ['EN', 'Hard rock', '1987', 'USA'],
        song: { title: 'Sweet Child O’ Mine', emojis: '🍬👶' },
      },
      {
        artist: 'Scorpions', artistEmojis: '🦂', difficulty: 4, hints: ['EN', 'Rock', '1990', 'Germany'],
        song: { title: 'Wind of Change', emojis: '🌬️🔄' },
      },
      {
        artist: 'Simon & Garfunkel', difficulty: 5, hints: ['EN', 'Folk rock', '1965 & 1970', 'USA'],
        songs: [
          { title: 'The Sound of Silence', emojis: '🔊🤫' },
          { title: 'Bridge over Troubled Water', emojis: '🌉🌊' },
        ],
      },
      {
        artist: 'Creedence Clearwater Revival', difficulty: 7, hints: ['EN', 'Rock', '1969 & 1971', 'USA'],
        songs: [
          { title: 'Bad Moon Rising', emojis: '😈🌙' },
          { title: 'Have You Ever Seen the Rain', emojis: '👀🌧️' },
        ],
      },
      {
        artist: 'Led Zeppelin', difficulty: 9, hints: ['EN', 'Hard rock', '1970 & 1971', 'UK'],
        songs: [
          { title: 'Immigrant Song', emojis: '🧳🎵' },
          { title: 'Stairway to Heaven', emojis: '🪜😇' },
        ],
      },
      {
        artist: 'Elton John', difficulty: 3, hints: ['EN', 'Pop rock', '1971 & 1972', 'UK'],
        songs: [
          { title: 'Tiny Dancer', emojis: '🤏💃' },
          { title: 'Rocket Man', emojis: '🚀👨' },
        ],
      },
    ],
  },
  {
    name: 'Disco, soul & 80s pop',
    rounds: [
      {
        artist: 'ABBA', difficulty: 5, hints: ['EN', 'Pop', '1976', 'Sweden'],
        songs: [
          { title: 'Dancing Queen', emojis: '💃👑' },
          { title: 'Money, Money, Money', emojis: '💰💰' },
        ],
      },
      {
        artist: 'Bob Marley & The Wailers', difficulty: 3, hints: ['EN', 'Reggae', '1973 & 1977', 'Jamaica'],
        songs: [
          { title: 'I Shot the Sheriff', emojis: '🔫🤠' },
          { title: 'Three Little Birds', emojis: '3️⃣🐦' },
        ],
      },
      {
        artist: 'Earth, Wind & Fire', artistEmojis: '🌍🔥', difficulty: 9, hints: ['EN', 'Funk', '1978', 'USA'],
        song: { title: 'September', emojis: '🍂📅' },
      },
      {
        artist: 'Michael Jackson', difficulty: 4, hints: ['EN', 'Pop', '1982 & 1991', 'USA'],
        songs: [
          { title: 'Thriller', emojis: '🧟🌕' },
          { title: 'Black or White', emojis: '⚫⚪' },
        ],
      },
      {
        artist: 'Culture Club', artistEmojis: '🎭♣️', difficulty: 5, hints: ['EN', 'Pop', '1983', 'UK'],
        song: { title: 'Karma Chameleon', emojis: '🦎' },
      },
      {
        artist: 'Prince', artistEmojis: '🤴', difficulty: 5, hints: ['EN', 'Pop', '1984', 'USA'],
        song: { title: 'Purple Rain', emojis: '🟣🌧️' },
      },
      {
        artist: 'Aretha Franklin', difficulty: 5, hints: ['EN', 'Soul', '1967 & 1968', 'USA'],
        songs: [
          { title: 'Respect', emojis: '🫡' },
          { title: 'Think', emojis: '🤔' },
        ],
      },
      {
        artist: 'Bill Withers', difficulty: 7, hints: ['EN', 'Soul', '1971 & 1972', 'USA'],
        songs: [
          { title: 'Ain’t No Sunshine', emojis: '🚫☀️' },
          { title: 'Lean on Me', emojis: '🫂' },
        ],
      },
      {
        artist: 'Stevie Wonder', difficulty: 4, hints: ['EN', 'Soul', '1972 & 1984', 'USA'],
        songs: [
          { title: 'Superstition', emojis: '🐈‍⬛🪜' },
          { title: 'I Just Called to Say I Love You', emojis: '📞❤️' },
        ],
      },
      {
        artist: 'Gloria Gaynor', difficulty: 6, hints: ['EN', 'Disco', '1974 & 1978', 'USA'],
        songs: [
          { title: 'Never Can Say Goodbye', emojis: '🚫👋' },
          { title: 'I Will Survive', emojis: '🏝️💪' },
        ],
      },
      {
        artist: 'Bee Gees', artistEmojis: '🐝🐝', difficulty: 9, hints: ['EN', 'Disco', '1977', 'UK'],
        song: { title: 'Stayin’ Alive', emojis: '🫀🕺' },
      },
      {
        artist: 'Village People', artistEmojis: '👷🤠', difficulty: 4, hints: ['EN', 'Disco', '1979', 'USA'],
        song: { title: 'In the Navy', emojis: '⚓🚢' },
      },
      {
        artist: 'Kool & the Gang', artistEmojis: '😎👥', difficulty: 5, hints: ['EN', 'Funk', '1980', 'USA'],
        song: { title: 'Celebration', emojis: '🎉🥳' },
      },
      {
        artist: 'Survivor', artistEmojis: '🏝️🏆', difficulty: 9, hints: ['EN', 'Rock', '1982', 'USA'],
        song: { title: 'Eye of the Tiger', emojis: '👁️🐯' },
      },
      {
        artist: 'The Weather Girls', artistEmojis: '🌦️👯‍♀️', difficulty: 4, hints: ['EN', 'Disco', '1982', 'USA'],
        song: { title: 'It’s Raining Men', emojis: '🌧️👨' },
      },
      {
        artist: 'Toto', artistEmojis: '🐶🌪️', difficulty: 6, hints: ['EN', 'Pop rock', '1982', 'USA'],
        song: { title: 'Africa', emojis: '🌍🦁' },
      },
      {
        artist: 'Eurythmics', difficulty: 6, hints: ['EN', 'Synth-pop', '1983 & 1985', 'UK'],
        songs: [
          { title: 'Sweet Dreams (Are Made of This)', emojis: '🍬💭' },
          { title: 'There Must Be an Angel', emojis: '👼' },
        ],
      },
      {
        artist: 'Madonna', difficulty: 8, hints: ['EN', 'Pop', '1984 & 1989', 'USA'],
        songs: [
          { title: 'Material Girl', emojis: '💰👧' },
          { title: 'Like a Prayer', emojis: '👍🙏' },
        ],
      },
      {
        artist: 'Tina Turner', difficulty: 8, hints: ['EN', 'Pop', '1984 & 1989', 'USA'],
        songs: [
          { title: 'What’s Love Got to Do with It', emojis: '❓❤️' },
          { title: 'The Best', emojis: '🥇' },
        ],
      },
      {
        artist: 'Whitney Houston', difficulty: 7, hints: ['EN', 'Pop', '1987 & 1992', 'USA'],
        songs: [
          { title: 'I Wanna Dance with Somebody', emojis: '💃👤' },
          { title: 'I Will Always Love You', emojis: '♾️❤️' },
        ],
      },
    ],
  },
  {
    name: 'Indie & alternative',
    rounds: [
      {
        artist: 'Red Hot Chili Peppers', artistEmojis: '🔥🌶️', difficulty: 8, hints: ['EN', 'Funk rock', '1991', 'USA'],
        song: { title: 'Under the Bridge', emojis: '👇🌉' },
      },
      {
        artist: 'Coldplay', difficulty: 8, hints: ['EN', 'Rock', '2000 & 2014', 'UK'],
        songs: [
          { title: 'Yellow', emojis: '🟡' },
          { title: 'A Sky Full of Stars', emojis: '🌌⭐' },
        ],
      },
      {
        artist: 'The Killers', artistEmojis: '🔪', difficulty: 9, hints: ['EN', 'Indie rock', '2003', 'USA'],
        song: { title: 'Mr. Brightside', emojis: '👨☀️' },
      },
      {
        artist: 'Gorillaz', artistEmojis: '🦍', difficulty: 9, hints: ['EN', 'Alternative', '2005', 'UK'],
        song: { title: 'Feel Good Inc.', emojis: '😊🏢' },
      },
      {
        artist: 'Arctic Monkeys', artistEmojis: '🧊🐒', difficulty: 7, hints: ['EN', 'Indie rock', '2005', 'UK'],
        song: { title: 'I Bet You Look Good on the Dancefloor', emojis: '🎲🪩' },
      },
      {
        artist: 'Snow Patrol', artistEmojis: '❄️👮', difficulty: 6, hints: ['EN', 'Alternative', '2006', 'UK'],
        song: { title: 'Chasing Cars', emojis: '🏃🚗' },
      },
      {
        artist: 'Imagine Dragons', artistEmojis: '💭🐉', difficulty: 9, hints: ['EN', 'Pop rock', '2017', 'USA'],
        song: { title: 'Thunder', emojis: '🌩️' },
      },
      {
        artist: 'Nirvana', difficulty: 9, hints: ['EN', 'Grunge', '1991 & 1993', 'USA'],
        songs: [
          { title: 'Smells Like Teen Spirit', emojis: '👃👻' },
          { title: 'Heart-Shaped Box', emojis: '❤️📦' },
        ],
      },
      {
        artist: 'R.E.M.', artistEmojis: '😴👁️', difficulty: 4, hints: ['EN', 'Alternative rock', '1991', 'USA'],
        song: { title: 'Losing My Religion', emojis: '❌⛪' },
      },
      {
        artist: 'The Cure', artistEmojis: '💊', difficulty: 8, hints: ['EN', 'Alternative rock', '1992', 'UK'],
        song: { title: 'Friday I’m in Love', emojis: '📅😍' },
      },
      {
        artist: 'The Cranberries', difficulty: 8, hints: ['EN', 'Alternative rock', '1992 & 1994', 'Ireland'],
        songs: [
          { title: 'Dreams', emojis: '💤💭' },
          { title: 'Zombie', emojis: '🧟' },
        ],
      },
      {
        artist: 'Oasis', artistEmojis: '🏜️🌴', difficulty: 4, hints: ['EN', 'Britpop', '1995', 'UK'],
        song: { title: 'Wonderwall', emojis: '😮🧱' },
      },
      {
        artist: 'The Smashing Pumpkins', artistEmojis: '🔨🎃', difficulty: 8, hints: ['EN', 'Alternative rock', '1995', 'USA'],
        song: { title: 'Bullet with Butterfly Wings', emojis: '🔫🦋' },
      },
      {
        artist: 'Blur', artistEmojis: '🌫️', difficulty: 9, hints: ['EN', 'Britpop', '1997', 'UK'],
        song: { title: 'Song 2', emojis: '🎵2️⃣' },
      },
      {
        artist: 'Radiohead', artistEmojis: '📻👤', difficulty: 4, hints: ['EN', 'Alternative rock', '1997', 'UK'],
        song: { title: 'Karma Police', emojis: '☯️👮' },
      },
      {
        artist: 'Linkin Park', artistEmojis: '🔗🏞️', difficulty: 4, hints: ['EN', 'Nu metal', '2000', 'USA'],
        song: { title: 'In the End', emojis: '👉🔚' },
      },
      {
        artist: 'The White Stripes', artistEmojis: '⬜🦓', difficulty: 9, hints: ['EN', 'Garage rock', '2003', 'USA'],
        song: { title: 'Seven Nation Army', emojis: '7️⃣🪖' },
      },
      {
        artist: 'Green Day', artistEmojis: '🟢📅', difficulty: 7, hints: ['EN', 'Punk rock', '2004', 'USA'],
        song: { title: 'Boulevard of Broken Dreams', emojis: '🛣️💔' },
      },
      {
        artist: 'Florence + the Machine', artistEmojis: '👩⚙️', difficulty: 4, hints: ['EN', 'Indie pop', '2008', 'UK'],
        song: { title: 'Dog Days Are Over', emojis: '🐶🔚' },
      },
      {
        artist: 'The Black Keys', artistEmojis: '⚫🔑', difficulty: 7, hints: ['EN', 'Blues rock', '2011', 'USA'],
        song: { title: 'Lonely Boy', emojis: '😔👦' },
      },
    ],
  },
  {
    name: 'Modern pop & hip-hop',
    rounds: [
      {
        artist: 'Snoop Dogg', artistEmojis: '🐶', difficulty: 7, hints: ['EN', 'Hip-hop', '2004', 'USA'],
        song: { title: 'Drop It Like It’s Hot', emojis: '💧🔥' },
      },
      {
        artist: 'Shakira', difficulty: 6, hints: ['EN', 'Pop', '2006 & 2009', 'Colombia'],
        songs: [
          { title: 'Hips Don’t Lie', emojis: '💃🤥' },
          { title: 'She Wolf', emojis: '👩🐺' },
        ],
      },
      {
        artist: 'Rihanna', difficulty: 8, hints: ['EN', 'Pop', '2007 & 2012', 'Barbados'],
        songs: [
          { title: 'Umbrella', emojis: '☂️' },
          { title: 'Diamonds', emojis: '💎💎' },
        ],
      },
      {
        artist: 'Beyoncé', artistEmojis: '👸🐝', difficulty: 6, hints: ['EN', 'R&B', '2008', 'USA'],
        song: { title: 'Single Ladies', emojis: '💍💃' },
      },
      {
        artist: 'Lady Gaga', difficulty: 7, hints: ['EN', 'Pop', '2008 & 2009', 'USA'],
        songs: [
          { title: 'Poker Face', emojis: '🃏😐' },
          { title: 'Bad Romance', emojis: '👎🌹' },
        ],
      },
      {
        artist: 'Katy Perry', difficulty: 7, hints: ['EN', 'Pop', '2008 & 2010', 'USA'],
        songs: [
          { title: 'Hot n Cold', emojis: '🥵🥶' },
          { title: 'Firework', emojis: '🎆' },
        ],
      },
      {
        artist: 'Taylor Swift', difficulty: 8, hints: ['EN', 'Pop', '2008 & 2014', 'USA'],
        songs: [
          { title: 'Love Story', emojis: '❤️📖' },
          { title: 'Blank Space', emojis: '⬜🌌' },
        ],
      },
      {
        artist: 'Bruno Mars', artistEmojis: '🔴🪐', difficulty: 9, hints: ['EN', 'Pop', '2010', 'USA'],
        song: { title: 'Grenade', emojis: '💣' },
      },
      {
        artist: 'Adele', difficulty: 4, hints: ['EN', 'Soul', '2011 & 2012', 'UK'],
        songs: [
          { title: 'Set Fire to the Rain', emojis: '🔥🌧️' },
          { title: 'Skyfall', emojis: '☁️⬇️' },
        ],
      },
      {
        artist: 'Daft Punk', artistEmojis: '🤖🤖', difficulty: 8, hints: ['EN', 'Electronic', '2013', 'France'],
        song: { title: 'Get Lucky', emojis: '🍀' },
      },
      {
        artist: 'Eminem', artistEmojis: 'Ⓜ️Ⓜ️', difficulty: 7, hints: ['EN', 'Hip-hop', '2013', 'USA'],
        song: { title: 'Rap God', emojis: '🎤🙏' },
      },
      {
        artist: 'Ed Sheeran', difficulty: 9, hints: ['EN', 'Pop', '2017', 'UK'],
        songs: [
          { title: 'Shape of You', emojis: '🔺🫵' },
          { title: 'Castle on the Hill', emojis: '🏰⛰️' },
        ],
      },
      {
        artist: 'Billie Eilish', difficulty: 6, hints: ['EN', 'Pop', '2019 & 2024', 'USA'],
        songs: [
          { title: 'Bad Guy', emojis: '😈👨' },
          { title: 'Birds of a Feather', emojis: '🐦🪶' },
        ],
      },
      {
        artist: 'Black Eyed Peas', artistEmojis: '👀🫛', difficulty: 9, hints: ['EN', 'Hip-hop', '2003', 'USA'],
        song: { title: 'Where Is the Love?', emojis: '❓❤️' },
      },
      {
        artist: 'Justin Bieber', difficulty: 5, hints: ['EN', 'Pop', '2010 & 2015', 'Canada'],
        songs: [
          { title: 'Baby', emojis: '👶👶' },
          { title: 'Sorry', emojis: '🙇' },
        ],
      },
      {
        artist: 'Miley Cyrus', difficulty: 6, hints: ['EN', 'Pop', '2013 & 2023', 'USA'],
        songs: [
          { title: 'Wrecking Ball', emojis: '🏗️⚫' },
          { title: 'Flowers', emojis: '💐' },
        ],
      },
      {
        artist: 'Harry Styles', difficulty: 3, hints: ['EN', 'Pop', '2017 & 2019', 'UK'],
        songs: [
          { title: 'Sign of the Times', emojis: '🪧⏰' },
          { title: 'Watermelon Sugar', emojis: '🍉🍬' },
        ],
      },
      {
        artist: 'Dua Lipa', difficulty: 3, hints: ['EN', 'Pop', '2017 & 2020', 'UK'],
        songs: [
          { title: 'New Rules', emojis: '🆕📏' },
          { title: 'Levitating', emojis: '🧘☁️' },
        ],
      },
      {
        artist: 'The Weeknd', artistEmojis: '📅🛋️', difficulty: 4, hints: ['EN', 'Synth-pop', '2019', 'Canada'],
        song: { title: 'Blinding Lights', emojis: '😎💡' },
      },
      {
        artist: 'Sabrina Carpenter', artistEmojis: '👩🪚', difficulty: 8, hints: ['EN', 'Pop', '2024', 'USA'],
        song: { title: 'Espresso', emojis: '☕' },
      },
    ],
  },
  {
    name: 'Christmas',
    rounds: [
      {
        artist: 'Bing Crosby', difficulty: 4, hints: ['EN', 'Easy listening', '1942 & 1943', 'USA'],
        songs: [
          { title: 'White Christmas', emojis: '⬜🎄' },
          { title: 'Jingle Bells', emojis: '🔔🔔' },
        ],
      },
      {
        artist: 'Frank Sinatra', difficulty: 7, hints: ['EN', 'Swing', '1950 & 1964', 'USA'],
        songs: [
          { title: 'Let It Snow!', emojis: '👍❄️' },
          { title: 'Fly Me to the Moon', emojis: '✈️🌙' },
        ],
      },
      {
        artist: 'John Lennon', difficulty: 5, hints: ['EN', 'Rock', '1971', 'UK'],
        songs: [
          { title: 'Imagine', emojis: '💭' },
          { title: 'Happy Xmas (War Is Over)', emojis: '🎄🕊️' },
        ],
      },
      {
        artist: 'Wham!', artistEmojis: '💥', difficulty: 5, hints: ['EN', 'Pop', '1984', 'UK'],
        song: { title: 'Last Christmas', emojis: '🔙🎄' },
      },
      {
        artist: 'Band Aid', artistEmojis: '🎸🩹', difficulty: 7, hints: ['EN', 'Pop', '1984', 'UK'],
        song: { title: 'Do They Know It’s Christmas?', emojis: '❓🎄' },
      },
      {
        artist: 'Shakin’ Stevens', artistEmojis: '🫨', difficulty: 9, hints: ['EN', 'Pop', '1985', 'UK'],
        song: { title: 'Merry Christmas Everyone', emojis: '🎄👨‍👩‍👧‍👦' },
      },
      {
        artist: 'Chris Rea', difficulty: 6, hints: ['EN', 'Rock', '1986 & 1989', 'UK'],
        songs: [
          { title: 'Driving Home for Christmas', emojis: '🚗🎄' },
          { title: 'The Road to Hell', emojis: '🛣️😈' },
        ],
      },
      {
        artist: 'Mariah Carey', difficulty: 7, hints: ['EN', 'Pop', '1993 & 1994', 'USA'],
        songs: [
          { title: 'Hero', emojis: '🦸‍♀️' },
          { title: 'All I Want for Christmas Is You', emojis: '🎄🫵' },
        ],
      },
      {
        artist: 'Gene Autry', difficulty: 8, hints: ['EN', 'Country', '1949 & 1950', 'USA'],
        songs: [
          { title: 'Rudolph the Red-Nosed Reindeer', emojis: '🔴🦌' },
          { title: 'Everyday I Love You Less and Less', emojis: '🥶⛄' },
        ],
      },
      {
        artist: 'Elvis Presley', artistEmojis: '👑🎸', difficulty: 6, hints: ['EN', 'Rock ’n’ roll', '1957', 'USA'],
        song: { title: 'Blue Christmas', emojis: '🔵🎄' },
      },
    ],
  },
]
