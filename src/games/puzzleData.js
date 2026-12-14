export const PUZZLE_SESSION_LENGTH = 10

export const PUZZLES = [
  // Sequences
  {
    id: 'seq-1',
    category: 'Sequence',
    question: 'What comes next: 2, 4, 8, 16, ?',
    options: ['24', '30', '32', '36'],
    answer: '32',
    hint: 'Multiply the previous number by 2.',
    explanation: 'Each term doubles: 16 × 2 = 32.',
  },
  {
    id: 'seq-2',
    category: 'Sequence',
    question: 'What comes next: 1, 1, 2, 3, 5, 8, ?',
    options: ['11', '12', '13', '15'],
    answer: '13',
    hint: 'Add the last two numbers together.',
    explanation: 'Fibonacci sequence: 5 + 8 = 13.',
  },
  {
    id: 'seq-3',
    category: 'Sequence',
    question: 'What comes next: 3, 6, 11, 18, 27, ?',
    options: ['36', '38', '40', '42'],
    answer: '38',
    hint: 'Look at how much increases each step (+3, +5, +7...).',
    explanation: 'Differences increase by 2 (+3, +5, +7, +9, +11): 27 + 11 = 38.',
  },
  {
    id: 'seq-4',
    category: 'Sequence',
    question: 'What comes next: 81, 27, 9, 3, ?',
    options: ['0', '1', '2', '3'],
    answer: '1',
    hint: 'Divide each number by a constant factor.',
    explanation: 'Each term is divided by 3: 3 ÷ 3 = 1.',
  },
  {
    id: 'seq-5',
    category: 'Sequence',
    question: 'What comes next: 2, 6, 12, 20, 30, ?',
    options: ['40', '42', '44', '48'],
    answer: '42',
    hint: 'Check the step differences (+4, +6, +8, +10...).',
    explanation: 'Differences grow by 2 each time: 30 + 12 = 42.',
  },
  {
    id: 'seq-6',
    category: 'Sequence',
    question: 'What comes next: 100, 91, 83, 76, 70, ?',
    options: ['63', '64', '65', '66'],
    answer: '65',
    hint: 'Notice the subtracted amount shrinks by 1 each step.',
    explanation: 'Steps are -9, -8, -7, -6, -5: 70 - 5 = 65.',
  },
  {
    id: 'seq-7',
    category: 'Sequence',
    question: 'What comes next: 4, 9, 16, 25, 36, ?',
    options: ['45', '48', '49', '52'],
    answer: '49',
    hint: 'Think of square numbers (2², 3², 4²...).',
    explanation: 'Consecutive squares: 7² = 49.',
  },
  {
    id: 'seq-8',
    category: 'Sequence',
    question: 'What comes next: 5, 10, 20, 40, ?',
    options: ['60', '70', '80', '100'],
    answer: '80',
    hint: 'Each value is a fixed multiple of the previous one.',
    explanation: 'Each term doubles: 40 × 2 = 80.',
  },

  // Analogies
  {
    id: 'ana-1',
    category: 'Analogy',
    question: 'Hot is to Cold as Day is to ___',
    options: ['Sun', 'Night', 'Light', 'Morning'],
    answer: 'Night',
    hint: 'Look for direct opposites.',
    explanation: 'Hot and Cold are opposites, just as Day and Night are opposites.',
  },
  {
    id: 'ana-2',
    category: 'Analogy',
    question: 'Book is to Read as Fork is to ___',
    options: ['Cook', 'Eat', 'Cut', 'Plate'],
    answer: 'Eat',
    hint: 'Think about the primary action associated with the object.',
    explanation: 'You use a book to read, and a fork to eat.',
  },
  {
    id: 'ana-3',
    category: 'Analogy',
    question: 'Bird is to Fly as Fish is to ___',
    options: ['Walk', 'Jump', 'Swim', 'Dive'],
    answer: 'Swim',
    hint: 'Consider how each animal moves in its natural habitat.',
    explanation: 'A bird flies through the air; a fish swims in water.',
  },
  {
    id: 'ana-4',
    category: 'Analogy',
    question: 'Clock is to Time as Thermometer is to ___',
    options: ['Weather', 'Heat', 'Temperature', 'Pressure'],
    answer: 'Temperature',
    hint: 'What specific quantity does each instrument measure?',
    explanation: 'A clock measures time, while a thermometer measures temperature.',
  },
  {
    id: 'ana-5',
    category: 'Analogy',
    question: 'Painter is to Brush as Writer is to ___',
    options: ['Paper', 'Pen', 'Story', 'Desk'],
    answer: 'Pen',
    hint: 'Match the creator with their primary tool.',
    explanation: 'A painter creates with a brush; a writer creates with a pen.',
  },
  {
    id: 'ana-6',
    category: 'Analogy',
    question: 'Petal is to Flower as Page is to ___',
    options: ['Word', 'Book', 'Ink', 'Library'],
    answer: 'Book',
    hint: 'Think of a part-to-whole relationship.',
    explanation: 'Petals make up a flower; pages make up a book.',
  },
  {
    id: 'ana-7',
    category: 'Analogy',
    question: 'Doctor is to Hospital as Teacher is to ___',
    options: ['Student', 'Lesson', 'School', 'Exam'],
    answer: 'School',
    hint: 'Match the profession with its workplace.',
    explanation: 'A doctor works at a hospital; a teacher works at a school.',
  },
  {
    id: 'ana-8',
    category: 'Analogy',
    question: 'Light is to Dark as Loud is to ___',
    options: ['Sound', 'Quiet', 'Echo', 'Sharp'],
    answer: 'Quiet',
    hint: 'Identify the antonym pair.',
    explanation: 'Light and Dark are opposites, just as Loud and Quiet are opposites.',
  },

  // Odd One Out
  {
    id: 'odd-1',
    category: 'Odd One Out',
    question: 'Which item does not belong?',
    options: ['Square', 'Triangle', 'Circle', 'Cube'],
    answer: 'Cube',
    hint: 'Compare the dimensions of the shapes.',
    explanation: 'Square, Triangle, and Circle are 2D shapes; Cube is a 3D solid.',
  },
  {
    id: 'odd-2',
    category: 'Odd One Out',
    question: 'Which item does not belong?',
    options: ['Mercury', 'Venus', 'Moon', 'Mars'],
    answer: 'Moon',
    hint: 'Think about astronomical classification.',
    explanation: 'Mercury, Venus, and Mars are planets; the Moon is a natural satellite.',
  },
  {
    id: 'odd-3',
    category: 'Odd One Out',
    question: 'Which item does not belong?',
    options: ['Apple', 'Banana', 'Carrot', 'Mango'],
    answer: 'Carrot',
    hint: 'Separate fruits from vegetables.',
    explanation: 'Apple, Banana, and Mango are fruits; Carrot is a vegetable.',
  },
  {
    id: 'odd-4',
    category: 'Odd One Out',
    question: 'Which number does not belong?',
    options: ['2', '3', '5', '9'],
    answer: '9',
    hint: 'Check which number is divisible by something other than 1 and itself.',
    explanation: '2, 3, and 5 are prime numbers; 9 (3 × 3) is composite.',
  },
  {
    id: 'odd-5',
    category: 'Odd One Out',
    question: 'Which instrument does not belong?',
    options: ['Violin', 'Guitar', 'Flute', 'Cello'],
    answer: 'Flute',
    hint: 'Group them by how sound is produced.',
    explanation: 'Violin, Guitar, and Cello are string instruments; Flute is a wind instrument.',
  },
  {
    id: 'odd-6',
    category: 'Odd One Out',
    question: 'Which item does not belong?',
    options: ['HTML', 'CSS', 'Python', 'JPEG'],
    answer: 'JPEG',
    hint: 'Three relate to writing code or markup.',
    explanation: 'HTML, CSS, and Python are web/programming languages; JPEG is an image file format.',
  },
  {
    id: 'odd-7',
    category: 'Odd One Out',
    question: 'Which item does not belong?',
    options: ['Monday', 'Wednesday', 'Friday', 'January'],
    answer: 'January',
    hint: 'Look at the unit of calendar time.',
    explanation: 'Monday, Wednesday, and Friday are days of the week; January is a month.',
  },
  {
    id: 'odd-8',
    category: 'Odd One Out',
    question: 'Which number does not belong?',
    options: ['16', '25', '36', '48'],
    answer: '48',
    hint: 'Check which numbers are perfect squares.',
    explanation: '16 (4²), 25 (5²), and 36 (6²) are perfect squares; 48 is not.',
  },
]

function shuffleArray(items) {
  const arr = [...items]
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[arr[i], arr[j]] = [arr[j], arr[i]]
  }
  return arr
}

export function buildPuzzleSession(count = PUZZLE_SESSION_LENGTH) {
  return shuffleArray(PUZZLES)
    .slice(0, count)
    .map((puzzle) => ({
      ...puzzle,
      options: shuffleArray(puzzle.options),
    }))
}
