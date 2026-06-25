// ===== Word Lists and Quotes for TypeRush =====

const WORD_LIST: string[] = [
  'the', 'be', 'to', 'of', 'and', 'a', 'in', 'that', 'have', 'it',
  'for', 'not', 'on', 'with', 'he', 'as', 'you', 'do', 'at', 'this',
  'but', 'his', 'by', 'from', 'they', 'we', 'say', 'her', 'she', 'or',
  'an', 'will', 'my', 'one', 'all', 'would', 'there', 'their', 'what', 'so',
  'up', 'out', 'if', 'about', 'who', 'get', 'which', 'go', 'me', 'when',
  'make', 'can', 'like', 'time', 'no', 'just', 'him', 'know', 'take', 'people',
  'into', 'year', 'your', 'good', 'some', 'could', 'them', 'see', 'other', 'than',
  'then', 'now', 'look', 'only', 'come', 'its', 'over', 'think', 'also', 'back',
  'after', 'use', 'two', 'how', 'our', 'work', 'first', 'well', 'way', 'even',
  'new', 'want', 'because', 'any', 'these', 'give', 'day', 'most', 'us', 'great',
  'between', 'need', 'large', 'often', 'hand', 'high', 'place', 'small', 'under', 'long',
  'right', 'still', 'house', 'world', 'last', 'school', 'never', 'city', 'tree', 'cross',
  'farm', 'hard', 'start', 'might', 'story', 'saw', 'far', 'sea', 'draw', 'left',
  'late', 'run', 'while', 'press', 'close', 'night', 'real', 'life', 'few', 'north',
  'open', 'seem', 'together', 'next', 'white', 'children', 'begin', 'got', 'walk', 'example',
  'ease', 'paper', 'group', 'always', 'music', 'those', 'both', 'mark', 'book', 'letter',
  'until', 'mile', 'river', 'car', 'feet', 'care', 'second', 'enough', 'plain', 'girl',
  'usual', 'young', 'ready', 'above', 'ever', 'red', 'list', 'though', 'feel', 'talk',
  'bird', 'soon', 'body', 'dog', 'family', 'direct', 'pose', 'leave', 'song', 'measure',
  'door', 'product', 'black', 'short', 'number', 'class', 'wind', 'question', 'happen', 'complete',
  'ship', 'area', 'half', 'rock', 'order', 'fire', 'south', 'problem', 'piece', 'told',
  'knew', 'pass', 'since', 'top', 'whole', 'king', 'space', 'heard', 'best', 'hour',
  'better', 'true', 'during', 'hundred', 'five', 'remember', 'step', 'early', 'hold', 'west',
  'ground', 'interest', 'reach', 'fast', 'verb', 'sing', 'listen', 'six', 'table', 'travel',
  'less', 'morning', 'ten', 'simple', 'several', 'vowel', 'toward', 'war', 'lay', 'against',
  'pattern', 'slow', 'center', 'love', 'person', 'money', 'serve', 'appear', 'road', 'map',
  'rain', 'rule', 'govern', 'pull', 'cold', 'notice', 'voice', 'unit', 'power', 'town',
  'fine', 'certain', 'fly', 'fall', 'lead', 'cry', 'dark', 'machine', 'note', 'wait',
  'plan', 'figure', 'star', 'box', 'noun', 'field', 'rest', 'correct', 'able', 'pound',
  'done', 'beauty', 'drive', 'stood', 'contain', 'front', 'teach', 'week', 'final', 'gave',
  'green', 'oh', 'quick', 'develop', 'ocean', 'warm', 'free', 'minute', 'strong', 'special',
  'mind', 'behind', 'clear', 'tail', 'produce', 'fact', 'street', 'inch', 'lot', 'nothing',
  'course', 'stay', 'wheel', 'full', 'force', 'blue', 'object', 'decide', 'surface', 'deep',
  'moon', 'island', 'foot', 'system', 'busy', 'test', 'record', 'boat', 'common', 'gold',
  'possible', 'plane', 'stead', 'dry', 'wonder', 'laugh', 'thousand', 'ago', 'ran', 'check',
  'game', 'shape', 'equate', 'hot', 'miss', 'brought', 'heat', 'snow', 'tire', 'bring',
  'yes', 'distant', 'fill', 'east', 'paint', 'language', 'among', 'grand', 'ball', 'yet',
  'wave', 'drop', 'heart', 'am', 'present', 'heavy', 'dance', 'engine', 'position', 'arm',
  'wide', 'sail', 'material', 'size', 'vary', 'settle', 'speak', 'weight', 'general', 'ice',
  'matter', 'circle', 'pair', 'include', 'divide', 'syllable', 'felt', 'perhaps', 'pick', 'sudden',
  'count', 'square', 'reason', 'length', 'represent', 'art', 'subject', 'region', 'energy', 'hunt',
  'probable', 'bed', 'brother', 'egg', 'ride', 'cell', 'believe', 'fraction', 'forest', 'sit',
  'race', 'window', 'store', 'summer', 'train', 'sleep', 'prove', 'lone', 'leg', 'exercise',
  'wall', 'catch', 'mount', 'wish', 'sky', 'board', 'joy', 'winter', 'sat', 'written',
  'wild', 'instrument', 'kept', 'glass', 'grass', 'cow', 'job', 'edge', 'sign', 'visit',
  'past', 'soft', 'fun', 'bright', 'gas', 'weather', 'month', 'million', 'bear', 'finish',
  'happy', 'hope', 'flower', 'clothe', 'strange', 'gone', 'jump', 'baby', 'eight', 'village',
  'meet', 'root', 'buy', 'raise', 'solve', 'metal', 'whether', 'push', 'seven', 'paragraph',
  'third', 'shall', 'held', 'hair', 'describe', 'cook', 'floor', 'either', 'result', 'burn',
  'hill', 'safe', 'cat', 'century', 'consider', 'type', 'law', 'bit', 'coast', 'copy',
  'phrase', 'silent', 'tall', 'sand', 'soil', 'roll', 'temperature', 'finger', 'industry', 'value',
  'fight', 'lie', 'beat', 'excite', 'natural', 'view', 'sense', 'ear', 'else', 'quite',
  'broke', 'case', 'middle', 'kill', 'son', 'lake', 'moment', 'scale', 'loud', 'spring',
  'observe', 'child', 'straight', 'consonant', 'nation', 'dictionary', 'milk', 'speed', 'method', 'organ',
  'pay', 'age', 'section', 'dress', 'cloud', 'surprise', 'quiet', 'stone', 'tiny', 'climb',
  'cool', 'design', 'poor', 'lot', 'experiment', 'bottom', 'key', 'iron', 'single', 'stick',
  'flat', 'twenty', 'skin', 'smile', 'crease', 'hole', 'trade', 'melody', 'trip', 'office',
  'receive', 'row', 'mouth', 'exact', 'symbol', 'die', 'least', 'trouble', 'shout', 'except',
  'wrote', 'seed', 'tone', 'join', 'suggest', 'clean', 'break', 'lady', 'yard', 'rise',
  'bad', 'blow', 'oil', 'blood', 'touch', 'grew', 'cent', 'mix', 'team', 'wire',
  'cost', 'lost', 'brown', 'wear', 'garden', 'equal', 'sent', 'choose', 'fell', 'fit',
  'flow', 'fair', 'bank', 'collect', 'save', 'control', 'decimal', 'gentle', 'woman', 'captain',
  'practice', 'separate', 'difficult', 'doctor', 'please', 'protect', 'noon', 'whose', 'locate', 'ring',
  'character', 'insect', 'caught', 'period', 'indicate', 'radio', 'spoke', 'atom', 'human', 'history',
  'effect', 'electric', 'expect', 'crop', 'modern', 'element', 'hit', 'student', 'corner', 'party',
  'supply', 'bone', 'rail', 'imagine', 'provide', 'agree', 'thus', 'capital', 'won\'t', 'chair',
  'danger', 'fruit', 'rich', 'thick', 'soldier', 'process', 'operate', 'guess', 'necessary', 'sharp',
  'wing', 'create', 'neighbor', 'wash', 'bat', 'rather', 'crowd', 'corn', 'compare', 'poem',
  'string', 'bell', 'depend', 'meat', 'rub', 'tube', 'famous', 'dollar', 'stream', 'fear',
  'sight', 'thin', 'triangle', 'planet', 'hurry', 'chief', 'colony', 'clock', 'mine', 'tie',
  'enter', 'major', 'fresh', 'search', 'send', 'yellow', 'gun', 'allow', 'print', 'dead',
  'spot', 'desert', 'suit', 'current', 'lift', 'rose', 'continue', 'block', 'chart', 'hat',
  'sell', 'success', 'company', 'subtract', 'event', 'particular', 'deal', 'swim', 'term', 'opposite',
  'wife', 'shoe', 'shoulder', 'spread', 'arrange', 'camp', 'invent', 'cotton', 'born', 'determine',
  'quart', 'nine', 'truck', 'noise', 'level', 'chance', 'gather', 'shop', 'stretch', 'throw',
  'shine', 'property', 'column', 'molecule', 'select', 'wrong', 'gray', 'repeat', 'require', 'broad',
  'prepare', 'salt', 'nose', 'plural', 'anger', 'claim', 'continent', 'oxygen', 'sugar', 'death',
  'pretty', 'skill', 'women', 'season', 'solution', 'magnet', 'silver', 'thank', 'branch', 'match',
  'suffix', 'especially', 'fig', 'afraid', 'huge', 'sister', 'steel', 'discuss', 'forward', 'similar',
  'guide', 'experience', 'score', 'apple', 'bought', 'led', 'pitch', 'coat', 'mass', 'card',
  'band', 'rope', 'slip', 'win', 'dream', 'evening', 'condition', 'feed', 'tool', 'total',
  'basic', 'smell', 'valley', 'nor', 'double', 'seat', 'arrive', 'master', 'track', 'parent',
  'shore', 'division', 'sheet', 'substance', 'favor', 'connect', 'post', 'spend', 'chord', 'fat',
  'glad', 'original', 'share', 'station', 'dad', 'bread', 'charge', 'proper', 'bar', 'offer',
  'segment', 'slave', 'duck', 'instant', 'market', 'degree', 'populate', 'chick', 'dear', 'enemy',
  'reply', 'drink', 'occur', 'support', 'speech', 'nature', 'range', 'steam', 'motion', 'path',
  'liquid', 'log', 'meant', 'quotient', 'teeth', 'shell', 'neck',
];

const QUOTES: string[] = [
  'The quick brown fox jumps over the lazy dog.',
  'Success is not final, failure is not fatal: it is the courage to continue that counts.',
  'The only way to do great work is to love what you do.',
  'Life is what happens when you are busy making other plans.',
  'The future belongs to those who believe in the beauty of their dreams.',
  'In the middle of difficulty lies opportunity.',
  'The best time to plant a tree was twenty years ago. The second best time is now.',
  'To be or not to be, that is the question.',
  'All that glitters is not gold.',
  'A journey of a thousand miles begins with a single step.',
  'The only thing we have to fear is fear itself.',
  'That which does not kill us makes us stronger.',
  'I think, therefore I am.',
  'The unexamined life is not worth living.',
  'It does not matter how slowly you go as long as you do not stop.',
  'The purpose of life is not to be happy. It is to be useful, to be honorable, to be compassionate.',
  'Get your facts first, then you can distort them as you please.',
  'The secret of getting ahead is getting started.',
  'Time you enjoy wasting was not wasted.',
  'The difference between stupidity and genius is that genius has its limits.',
  'Programming is the art of telling another human being what one wants the computer to do.',
  'First, solve the problem. Then, write the code.',
  'Experience is the name everyone gives to their mistakes.',
  'Any fool can write code that a computer can understand. Good programmers write code that humans can understand.',
  'Code is like humor. When you have to explain it, its bad.',
  'Talk is cheap. Show me the code.',
  'The best way to predict the future is to invent it.',
  'Debugging is twice as hard as writing the code in the first place.',
  'Science is what we understand well enough to explain to a computer.',
  'Always code as if the guy who ends up maintaining your code will be a violent psychopath who knows where you live.',
  'In theory, there is no difference between theory and practice.',
  'The computer was born to solve problems that did not exist before.',
  'Software is a great combination between artistry and engineering.',
  'The best error message is the one that never shows up.',
  'Python is executable pseudocode. Perl is executable line noise.',
  'A good programmer is someone who always looks both ways before crossing a one-way street.',
  'The most disastrous thing that you can ever learn is your first programming language.',
  'Before software can be reusable it first has to be usable.',
  'Make it work, make it right, make it fast.',
  'Computers are fast; developers keep them slow.',
  'Walking on water and developing software from a specification are easy if both are frozen.',
  'The function of good software is to make the complex appear to be simple.',
  'Programming is not about typing, it is about thinking.',
  'Every great developer you know got there by solving problems they were unqualified to solve.',
  'The most important property of a program is whether it accomplishes the intention of its user.',
  'Practicing programming is like practicing the piano. Either you do it every day or you get worse.',
  'Design is not just what it looks like and feels like. Design is how it works.',
  'If you cannot explain it simply, you do not understand it well enough.',
  'The noblest pleasure is the joy of understanding.',
  'The important thing is not to stop questioning.',
  'The only true wisdom is in knowing you know nothing.',
  'The greatest wealth is to live content with little.',
  'Courage is knowing what not to fear.',
  'Happiness is the highest good.',
  'The whole is greater than the sum of its parts.',
  'Wise men speak because they have something to say.',
  'The greatest glory in living lies not in never falling, but in rising every time we fall.',
  'The way to get started is to quit talking and begin doing.',
  'Your time is limited, so do not waste it living someone else\'s life.',
  'If life were predictable it would cease to be life, and be without flavor.',
  'Life is either a daring adventure or nothing at all.',
  'Many of life\'s failures are people who did not realize how close they were to success when they gave up.',
  'The greatest discovery of all time is that a person can change his future by merely changing his attitude.',
  'Believe you can and you are halfway there.',
  'The only impossible journey is the one you never begin.',
  'Everything you have ever wanted is on the other side of fear.',
  'Success usually comes to those who are too busy to be looking for it.',
  'The mind is everything. What you think you become.',
  'The best and most beautiful things in the world cannot be seen or even touched.',
  'It is during our darkest moments that we must focus to see the light.',
  'Do not judge each day by the harvest you reap but by the seeds that you plant.',
  'The future belongs to those who prepare for it today.',
  'What lies behind us and what lies before us are tiny matters compared to what lies within us.',
  'Thousands of candles can be lit from a single candle, and the life of the candle will not be shortened.',
  'Happiness does not come from doing what we like to do, but from liking what we have to do.',
  'In the end, it is not the years in your life that count, but the life in your years.',
  'The only person you are destined to become is the person you decide to be.',
  'Everything has beauty, but not everyone sees it.',
  'The greatest gift of life is friendship, and I have received it.',
  'Life is really simple, but we insist on making it complicated.',
  'Live as if you were to die tomorrow. Learn as if you were to live forever.',
  'The only source of knowledge is experience.',
  'A man is but what he knows.',
  'The art of being wise is the art of knowing what to overlook.',
  'Education is the most powerful weapon which you can use to change the world.',
  'The function of education is to teach one to think intensively and to think critically.',
];

/**
 * Get a random word from the word list
 */
export function getRandomWord(): string {
  return WORD_LIST[Math.floor(Math.random() * WORD_LIST.length)];
}

/**
 * Generate a list of random words
 */
export function getRandomWords(count: number): string[] {
  const words: string[] = [];
  for (let i = 0; i < count; i++) {
    words.push(getRandomWord());
  }
  return words;
}

/**
 * Get a random quote
 */
export function getRandomQuote(): string {
  return QUOTES[Math.floor(Math.random() * QUOTES.length)];
}

/**
 * Get a test string for the given mode
 */
export function getTestContent(mode: string, count?: number): string {
  switch (mode) {
    case 'words':
      return getRandomWords(count || 10).join(' ');
    case 'quotes':
      return getRandomQuote();
    case 'timed':
      // For timed mode, generate ~200 words to ensure enough content
      return getRandomWords(200).join(' ');
    default:
      return getRandomWords(10).join(' ');
  }
}
