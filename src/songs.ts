import type { Group } from './types.ts'

// The song list, divided into the groups that you can pick from at the start of
// a game. Each entry is one round, and there are two kinds:
//
//   Artist + song:  artistEmojis and one `song`
//   Two songs:      no artistEmojis, and two `songs` by the same artist
//
// Every `emojis` / `artistEmojis` field takes one or two emojis.
// The group name, genre, country and year are the extra hints.
// `difficulty` runs from 1 (easy) to 9 (hard): easier rounds tend to come first.
// Run `npm test` after editing to check the list.

export const groups: Group[] = [
  {
    name: 'Classic rock',
    rounds: [
      {
        artist: 'Elvis Presley', artistEmojis: '👑🎸', country: 'USA', genre: 'Rock ’n’ roll', difficulty: 3,
        song: { title: 'Blue Suede Shoes', emojis: '🔵👞', year: 1956 },
      },
      {
        artist: 'Johnny Cash', artistEmojis: '💵', country: 'USA', genre: 'Country', difficulty: 4,
        song: { title: 'Ring of Fire', emojis: '💍🔥', year: 1963 },
      },
      {
        artist: 'The Beach Boys', artistEmojis: '🏖️👦', country: 'USA', genre: 'Surf rock', difficulty: 3,
        song: { title: 'Surfin’ U.S.A.', emojis: '🏄🇺🇸', year: 1963 },
      },
      {
        artist: 'The Rolling Stones', artistEmojis: '🪨🪨', country: 'UK', genre: 'Rock', difficulty: 7,
        song: { title: 'Paint It Black', emojis: '🎨⚫', year: 1966 },
      },
      {
        artist: 'The Beatles', country: 'UK', genre: 'Rock', difficulty: 9,
        songs: [
          { title: 'Yellow Submarine', emojis: '🟡🚢', year: 1966 },
          { title: 'Here Comes the Sun', emojis: '👉☀️', year: 1969 },
        ],
      },
      {
        artist: 'The Doors', artistEmojis: '🚪🚪', country: 'USA', genre: 'Rock', difficulty: 6,
        song: { title: 'Light My Fire', emojis: '🕯️🔥', year: 1967 },
      },
      {
        artist: 'David Bowie', country: 'UK', genre: 'Rock', difficulty: 7,
        songs: [
          { title: 'Space Oddity', emojis: '🧑‍🚀🚀', year: 1969 },
          { title: 'Let’s Dance', emojis: '🕺', year: 1983 },
        ],
      },
      {
        artist: 'Deep Purple', artistEmojis: '⬇️🟣', country: 'UK', genre: 'Hard rock', difficulty: 9,
        song: { title: 'Smoke on the Water', emojis: '💨🌊', year: 1972 },
      },
      {
        artist: 'Eagles', artistEmojis: '🦅', country: 'USA', genre: 'Rock', difficulty: 8,
        song: { title: 'Hotel California', emojis: '🏨🌴', year: 1976 },
      },
      {
        artist: 'Queen', artistEmojis: '👑', country: 'UK', genre: 'Rock', difficulty: 4,
        song: { title: 'Bicycle Race', emojis: '🚲🏁', year: 1978 },
      },
      {
        artist: 'Pink Floyd', artistEmojis: '🩷', country: 'UK', genre: 'Progressive rock', difficulty: 8,
        song: { title: 'Another Brick in the Wall', emojis: '➕🧱', year: 1979 },
      },
      {
        artist: 'The Police', artistEmojis: '👮', country: 'UK', genre: 'Rock', difficulty: 9,
        song: { title: 'Message in a Bottle', emojis: '✉️🍾', year: 1979 },
      },
      {
        artist: 'AC/DC', artistEmojis: '🔌⚡', country: 'Australia', genre: 'Hard rock', difficulty: 3,
        song: { title: 'Back in Black', emojis: '🔙⚫', year: 1980 },
      },
      {
        artist: 'Europe', artistEmojis: '🇪🇺', country: 'Sweden', genre: 'Rock', difficulty: 7,
        song: { title: 'The Final Countdown', emojis: '🔚⏳', year: 1986 },
      },
      {
        artist: 'Guns N’ Roses', artistEmojis: '🔫🌹', country: 'USA', genre: 'Hard rock', difficulty: 5,
        song: { title: 'Sweet Child O’ Mine', emojis: '🍬👶', year: 1987 },
      },
      {
        artist: 'Scorpions', artistEmojis: '🦂', country: 'Germany', genre: 'Rock', difficulty: 4,
        song: { title: 'Wind of Change', emojis: '🌬️🔄', year: 1990 },
      },
      {
        artist: 'Simon & Garfunkel', country: 'USA', genre: 'Folk rock', difficulty: 5,
        songs: [
          { title: 'The Sound of Silence', emojis: '🔊🤫', year: 1965 },
          { title: 'Bridge over Troubled Water', emojis: '🌉🌊', year: 1970 },
        ],
      },
      {
        artist: 'Creedence Clearwater Revival', country: 'USA', genre: 'Rock', difficulty: 7,
        songs: [
          { title: 'Bad Moon Rising', emojis: '😈🌙', year: 1969 },
          { title: 'Have You Ever Seen the Rain', emojis: '👀🌧️', year: 1971 },
        ],
      },
      {
        artist: 'Led Zeppelin', country: 'UK', genre: 'Hard rock', difficulty: 9,
        songs: [
          { title: 'Immigrant Song', emojis: '🧳🎵', year: 1970 },
          { title: 'Stairway to Heaven', emojis: '🪜😇', year: 1971 },
        ],
      },
      {
        artist: 'Elton John', country: 'UK', genre: 'Pop rock', difficulty: 3,
        songs: [
          { title: 'Tiny Dancer', emojis: '🤏💃', year: 1971 },
          { title: 'Rocket Man', emojis: '🚀👨', year: 1972 },
        ],
      },
    ],
  },
  {
    name: 'Disco, soul & 80s pop',
    rounds: [
      {
        artist: 'ABBA', country: 'Sweden', genre: 'Pop', difficulty: 5,
        songs: [
          { title: 'Dancing Queen', emojis: '💃👑', year: 1976 },
          { title: 'Money, Money, Money', emojis: '💰💰', year: 1976 },
        ],
      },
      {
        artist: 'Bob Marley & The Wailers', country: 'Jamaica', genre: 'Reggae', difficulty: 3,
        songs: [
          { title: 'I Shot the Sheriff', emojis: '🔫🤠', year: 1973 },
          { title: 'Three Little Birds', emojis: '3️⃣🐦', year: 1977 },
        ],
      },
      {
        artist: 'Earth, Wind & Fire', artistEmojis: '🌍🔥', country: 'USA', genre: 'Funk', difficulty: 9,
        song: { title: 'September', emojis: '🍂📅', year: 1978 },
      },
      {
        artist: 'Michael Jackson', country: 'USA', genre: 'Pop', difficulty: 4,
        songs: [
          { title: 'Thriller', emojis: '🧟🌕', year: 1982 },
          { title: 'Black or White', emojis: '⚫⚪', year: 1991 },
        ],
      },
      {
        artist: 'Culture Club', artistEmojis: '🎭♣️', country: 'UK', genre: 'Pop', difficulty: 5,
        song: { title: 'Karma Chameleon', emojis: '🦎', year: 1983 },
      },
      {
        artist: 'Prince', artistEmojis: '🤴', country: 'USA', genre: 'Pop', difficulty: 5,
        song: { title: 'Purple Rain', emojis: '🟣🌧️', year: 1984 },
      },
      {
        artist: 'Aretha Franklin', country: 'USA', genre: 'Soul', difficulty: 5,
        songs: [
          { title: 'Respect', emojis: '🫡', year: 1967 },
          { title: 'Think', emojis: '🤔', year: 1968 },
        ],
      },
      {
        artist: 'Bill Withers', country: 'USA', genre: 'Soul', difficulty: 7,
        songs: [
          { title: 'Ain’t No Sunshine', emojis: '🚫☀️', year: 1971 },
          { title: 'Lean on Me', emojis: '🫂', year: 1972 },
        ],
      },
      {
        artist: 'Stevie Wonder', country: 'USA', genre: 'Soul', difficulty: 4,
        songs: [
          { title: 'Superstition', emojis: '🐈‍⬛🪜', year: 1972 },
          { title: 'I Just Called to Say I Love You', emojis: '📞❤️', year: 1984 },
        ],
      },
      {
        artist: 'Gloria Gaynor', country: 'USA', genre: 'Disco', difficulty: 6,
        songs: [
          { title: 'Never Can Say Goodbye', emojis: '🚫👋', year: 1974 },
          { title: 'I Will Survive', emojis: '🏝️💪', year: 1978 },
        ],
      },
      {
        artist: 'Bee Gees', artistEmojis: '🐝🐝', country: 'UK', genre: 'Disco', difficulty: 9,
        song: { title: 'Stayin’ Alive', emojis: '🫀🕺', year: 1977 },
      },
      {
        artist: 'Village People', artistEmojis: '👷🤠', country: 'USA', genre: 'Disco', difficulty: 4,
        song: { title: 'In the Navy', emojis: '⚓🚢', year: 1979 },
      },
      {
        artist: 'Kool & the Gang', artistEmojis: '😎👥', country: 'USA', genre: 'Funk', difficulty: 5,
        song: { title: 'Celebration', emojis: '🎉🥳', year: 1980 },
      },
      {
        artist: 'Survivor', artistEmojis: '🏝️🏆', country: 'USA', genre: 'Rock', difficulty: 9,
        song: { title: 'Eye of the Tiger', emojis: '👁️🐯', year: 1982 },
      },
      {
        artist: 'The Weather Girls', artistEmojis: '🌦️👯‍♀️', country: 'USA', genre: 'Disco', difficulty: 4,
        song: { title: 'It’s Raining Men', emojis: '🌧️👨', year: 1982 },
      },
      {
        artist: 'Toto', artistEmojis: '🐶🌪️', country: 'USA', genre: 'Pop rock', difficulty: 6,
        song: { title: 'Africa', emojis: '🌍🦁', year: 1982 },
      },
      {
        artist: 'Eurythmics', country: 'UK', genre: 'Synth-pop', difficulty: 6,
        songs: [
          { title: 'Sweet Dreams (Are Made of This)', emojis: '🍬💭', year: 1983 },
          { title: 'There Must Be an Angel', emojis: '👼', year: 1985 },
        ],
      },
      {
        artist: 'Madonna', country: 'USA', genre: 'Pop', difficulty: 8,
        songs: [
          { title: 'Material Girl', emojis: '💰👧', year: 1984 },
          { title: 'Like a Prayer', emojis: '👍🙏', year: 1989 },
        ],
      },
      {
        artist: 'Tina Turner', country: 'USA', genre: 'Pop', difficulty: 8,
        songs: [
          { title: 'What’s Love Got to Do with It', emojis: '❓❤️', year: 1984 },
          { title: 'The Best', emojis: '🥇', year: 1989 },
        ],
      },
      {
        artist: 'Whitney Houston', country: 'USA', genre: 'Pop', difficulty: 7,
        songs: [
          { title: 'I Wanna Dance with Somebody', emojis: '💃👤', year: 1987 },
          { title: 'I Will Always Love You', emojis: '♾️❤️', year: 1992 },
        ],
      },
    ],
  },
  {
    name: 'Indie & alternative',
    rounds: [
      {
        artist: 'Red Hot Chili Peppers', artistEmojis: '🔥🌶️', country: 'USA', genre: 'Funk rock', difficulty: 8,
        song: { title: 'Under the Bridge', emojis: '👇🌉', year: 1991 },
      },
      {
        artist: 'Coldplay', country: 'UK', genre: 'Rock', difficulty: 8,
        songs: [
          { title: 'Yellow', emojis: '🟡', year: 2000 },
          { title: 'A Sky Full of Stars', emojis: '🌌⭐', year: 2014 },
        ],
      },
      {
        artist: 'The Killers', artistEmojis: '🔪', country: 'USA', genre: 'Indie rock', difficulty: 9,
        song: { title: 'Mr. Brightside', emojis: '👨☀️', year: 2003 },
      },
      {
        artist: 'Gorillaz', artistEmojis: '🦍', country: 'UK', genre: 'Alternative', difficulty: 9,
        song: { title: 'Feel Good Inc.', emojis: '😊🏢', year: 2005 },
      },
      {
        artist: 'Arctic Monkeys', artistEmojis: '🧊🐒', country: 'UK', genre: 'Indie rock', difficulty: 7,
        song: { title: 'I Bet You Look Good on the Dancefloor', emojis: '🎲🪩', year: 2005 },
      },
      {
        artist: 'Snow Patrol', artistEmojis: '❄️👮', country: 'UK', genre: 'Alternative', difficulty: 6,
        song: { title: 'Chasing Cars', emojis: '🏃🚗', year: 2006 },
      },
      {
        artist: 'Imagine Dragons', artistEmojis: '💭🐉', country: 'USA', genre: 'Pop rock', difficulty: 9,
        song: { title: 'Thunder', emojis: '🌩️', year: 2017 },
      },
      {
        artist: 'Nirvana', country: 'USA', genre: 'Grunge', difficulty: 9,
        songs: [
          { title: 'Smells Like Teen Spirit', emojis: '👃👻', year: 1991 },
          { title: 'Heart-Shaped Box', emojis: '❤️📦', year: 1993 },
        ],
      },
      {
        artist: 'R.E.M.', artistEmojis: '😴👁️', country: 'USA', genre: 'Alternative rock', difficulty: 4,
        song: { title: 'Losing My Religion', emojis: '❌⛪', year: 1991 },
      },
      {
        artist: 'The Cure', artistEmojis: '💊', country: 'UK', genre: 'Alternative rock', difficulty: 8,
        song: { title: 'Friday I’m in Love', emojis: '📅😍', year: 1992 },
      },
      {
        artist: 'The Cranberries', country: 'Ireland', genre: 'Alternative rock', difficulty: 8,
        songs: [
          { title: 'Dreams', emojis: '💤💭', year: 1992 },
          { title: 'Zombie', emojis: '🧟', year: 1994 },
        ],
      },
      {
        artist: 'Oasis', artistEmojis: '🏜️🌴', country: 'UK', genre: 'Britpop', difficulty: 4,
        song: { title: 'Wonderwall', emojis: '😮🧱', year: 1995 },
      },
      {
        artist: 'The Smashing Pumpkins', artistEmojis: '🔨🎃', country: 'USA', genre: 'Alternative rock', difficulty: 8,
        song: { title: 'Bullet with Butterfly Wings', emojis: '🔫🦋', year: 1995 },
      },
      {
        artist: 'Blur', artistEmojis: '🌫️', country: 'UK', genre: 'Britpop', difficulty: 9,
        song: { title: 'Song 2', emojis: '🎵2️⃣', year: 1997 },
      },
      {
        artist: 'Radiohead', artistEmojis: '📻👤', country: 'UK', genre: 'Alternative rock', difficulty: 4,
        song: { title: 'Karma Police', emojis: '☯️👮', year: 1997 },
      },
      {
        artist: 'Linkin Park', artistEmojis: '🔗🏞️', country: 'USA', genre: 'Nu metal', difficulty: 4,
        song: { title: 'In the End', emojis: '👉🔚', year: 2000 },
      },
      {
        artist: 'The White Stripes', artistEmojis: '⬜🦓', country: 'USA', genre: 'Garage rock', difficulty: 9,
        song: { title: 'Seven Nation Army', emojis: '7️⃣🪖', year: 2003 },
      },
      {
        artist: 'Green Day', artistEmojis: '🟢📅', country: 'USA', genre: 'Punk rock', difficulty: 7,
        song: { title: 'Boulevard of Broken Dreams', emojis: '🛣️💔', year: 2004 },
      },
      {
        artist: 'Florence + the Machine', artistEmojis: '👩⚙️', country: 'UK', genre: 'Indie pop', difficulty: 4,
        song: { title: 'Dog Days Are Over', emojis: '🐶🔚', year: 2008 },
      },
      {
        artist: 'The Black Keys', artistEmojis: '⚫🔑', country: 'USA', genre: 'Blues rock', difficulty: 7,
        song: { title: 'Lonely Boy', emojis: '😔👦', year: 2011 },
      },
    ],
  },
  {
    name: 'Modern pop & hip-hop',
    rounds: [
      {
        artist: 'Snoop Dogg', artistEmojis: '🐶', country: 'USA', genre: 'Hip-hop', difficulty: 7,
        song: { title: 'Drop It Like It’s Hot', emojis: '💧🔥', year: 2004 },
      },
      {
        artist: 'Shakira', country: 'Colombia', genre: 'Pop', difficulty: 6,
        songs: [
          { title: 'Hips Don’t Lie', emojis: '💃🤥', year: 2006 },
          { title: 'She Wolf', emojis: '👩🐺', year: 2009 },
        ],
      },
      {
        artist: 'Rihanna', country: 'Barbados', genre: 'Pop', difficulty: 8,
        songs: [
          { title: 'Umbrella', emojis: '☂️', year: 2007 },
          { title: 'Diamonds', emojis: '💎💎', year: 2012 },
        ],
      },
      {
        artist: 'Beyoncé', artistEmojis: '👸🐝', country: 'USA', genre: 'R&B', difficulty: 6,
        song: { title: 'Single Ladies', emojis: '💍💃', year: 2008 },
      },
      {
        artist: 'Lady Gaga', country: 'USA', genre: 'Pop', difficulty: 7,
        songs: [
          { title: 'Poker Face', emojis: '🃏😐', year: 2008 },
          { title: 'Bad Romance', emojis: '👎🌹', year: 2009 },
        ],
      },
      {
        artist: 'Katy Perry', country: 'USA', genre: 'Pop', difficulty: 7,
        songs: [
          { title: 'Hot n Cold', emojis: '🥵🥶', year: 2008 },
          { title: 'Firework', emojis: '🎆', year: 2010 },
        ],
      },
      {
        artist: 'Taylor Swift', country: 'USA', genre: 'Pop', difficulty: 8,
        songs: [
          { title: 'Love Story', emojis: '❤️📖', year: 2008 },
          { title: 'Blank Space', emojis: '⬜🌌', year: 2014 },
        ],
      },
      {
        artist: 'Bruno Mars', artistEmojis: '🔴🪐', country: 'USA', genre: 'Pop', difficulty: 9,
        song: { title: 'Grenade', emojis: '💣', year: 2010 },
      },
      {
        artist: 'Adele', country: 'UK', genre: 'Soul', difficulty: 4,
        songs: [
          { title: 'Set Fire to the Rain', emojis: '🔥🌧️', year: 2011 },
          { title: 'Skyfall', emojis: '☁️⬇️', year: 2012 },
        ],
      },
      {
        artist: 'Daft Punk', artistEmojis: '🤖🤖', country: 'France', genre: 'Electronic', difficulty: 8,
        song: { title: 'Get Lucky', emojis: '🍀', year: 2013 },
      },
      {
        artist: 'Eminem', artistEmojis: 'Ⓜ️Ⓜ️', country: 'USA', genre: 'Hip-hop', difficulty: 7,
        song: { title: 'Rap God', emojis: '🎤🙏', year: 2013 },
      },
      {
        artist: 'Ed Sheeran', country: 'UK', genre: 'Pop', difficulty: 9,
        songs: [
          { title: 'Shape of You', emojis: '🔺🫵', year: 2017 },
          { title: 'Castle on the Hill', emojis: '🏰⛰️', year: 2017 },
        ],
      },
      {
        artist: 'Billie Eilish', country: 'USA', genre: 'Pop', difficulty: 6,
        songs: [
          { title: 'Bad Guy', emojis: '😈👨', year: 2019 },
          { title: 'Birds of a Feather', emojis: '🐦🪶', year: 2024 },
        ],
      },
      {
        artist: 'Black Eyed Peas', artistEmojis: '👀🫛', country: 'USA', genre: 'Hip-hop', difficulty: 9,
        song: { title: 'Where Is the Love?', emojis: '❓❤️', year: 2003 },
      },
      {
        artist: 'Justin Bieber', country: 'Canada', genre: 'Pop', difficulty: 5,
        songs: [
          { title: 'Baby', emojis: '👶👶', year: 2010 },
          { title: 'Sorry', emojis: '🙇', year: 2015 },
        ],
      },
      {
        artist: 'Miley Cyrus', country: 'USA', genre: 'Pop', difficulty: 6,
        songs: [
          { title: 'Wrecking Ball', emojis: '🏗️⚫', year: 2013 },
          { title: 'Flowers', emojis: '💐', year: 2023 },
        ],
      },
      {
        artist: 'Harry Styles', country: 'UK', genre: 'Pop', difficulty: 3,
        songs: [
          { title: 'Sign of the Times', emojis: '🪧⏰', year: 2017 },
          { title: 'Watermelon Sugar', emojis: '🍉🍬', year: 2019 },
        ],
      },
      {
        artist: 'Dua Lipa', country: 'UK', genre: 'Pop', difficulty: 3,
        songs: [
          { title: 'New Rules', emojis: '🆕📏', year: 2017 },
          { title: 'Levitating', emojis: '🧘☁️', year: 2020 },
        ],
      },
      {
        artist: 'The Weeknd', artistEmojis: '📅🛋️', country: 'Canada', genre: 'Synth-pop', difficulty: 4,
        song: { title: 'Blinding Lights', emojis: '😎💡', year: 2019 },
      },
      {
        artist: 'Sabrina Carpenter', artistEmojis: '👩🪚', country: 'USA', genre: 'Pop', difficulty: 8,
        song: { title: 'Espresso', emojis: '☕', year: 2024 },
      },
    ],
  },
  {
    name: 'Christmas',
    rounds: [
      {
        artist: 'Bing Crosby', country: 'USA', genre: 'Easy listening', difficulty: 4,
        songs: [
          { title: 'White Christmas', emojis: '⬜🎄', year: 1942 },
          { title: 'Jingle Bells', emojis: '🔔🔔', year: 1943 },
        ],
      },
      {
        artist: 'Frank Sinatra', country: 'USA', genre: 'Swing', difficulty: 7,
        songs: [
          { title: 'Let It Snow!', emojis: '👍❄️', year: 1950 },
          { title: 'Fly Me to the Moon', emojis: '✈️🌙', year: 1964 },
        ],
      },
      {
        artist: 'John Lennon', country: 'UK', genre: 'Rock', difficulty: 5,
        songs: [
          { title: 'Imagine', emojis: '💭', year: 1971 },
          { title: 'Happy Xmas (War Is Over)', emojis: '🎄🕊️', year: 1971 },
        ],
      },
      {
        artist: 'Wham!', artistEmojis: '💥', country: 'UK', genre: 'Pop', difficulty: 5,
        song: { title: 'Last Christmas', emojis: '🔙🎄', year: 1984 },
      },
      {
        artist: 'Band Aid', artistEmojis: '🎸🩹', country: 'UK', genre: 'Pop', difficulty: 7,
        song: { title: 'Do They Know It’s Christmas?', emojis: '❓🎄', year: 1984 },
      },
      {
        artist: 'Shakin’ Stevens', artistEmojis: '🫨', country: 'UK', genre: 'Pop', difficulty: 9,
        song: { title: 'Merry Christmas Everyone', emojis: '🎄👨‍👩‍👧‍👦', year: 1985 },
      },
      {
        artist: 'Chris Rea', country: 'UK', genre: 'Rock', difficulty: 6,
        songs: [
          { title: 'Driving Home for Christmas', emojis: '🚗🎄', year: 1986 },
          { title: 'The Road to Hell', emojis: '🛣️😈', year: 1989 },
        ],
      },
      {
        artist: 'Mariah Carey', country: 'USA', genre: 'Pop', difficulty: 7,
        songs: [
          { title: 'Hero', emojis: '🦸‍♀️', year: 1993 },
          { title: 'All I Want for Christmas Is You', emojis: '🎄🫵', year: 1994 },
        ],
      },
      {
        artist: 'Gene Autry', country: 'USA', genre: 'Country', difficulty: 8,
        songs: [
          { title: 'Rudolph the Red-Nosed Reindeer', emojis: '🔴🦌', year: 1949 },
          { title: 'Everyday I Love You Less and Less', emojis: '🥶⛄', year: 1950 },
        ],
      },
      {
        artist: 'Elvis Presley', artistEmojis: '👑🎸', country: 'USA', genre: 'Rock ’n’ roll', difficulty: 6,
        song: { title: 'Blue Christmas', emojis: '🔵🎄', year: 1957 },
      },
    ],
  },
]
