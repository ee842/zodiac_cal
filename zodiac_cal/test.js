const { getZodiacSign } = require('./zodiac');

// Test cases
const testDates = [
  { month: 1, day: 15, expected: 'Capricorn' },
  { month: 3, day: 21, expected: 'Aries' },
  { month: 7, day: 23, expected: 'Leo' },
  { month: 12, day: 25, expected: 'Capricorn' }
];

console.log('Zodiac Sign Tests:\n');
testDates.forEach(test => {
  const result = getZodiacSign(test.month, test.day);
  const status = result === test.expected ? '✓' : '✗';
  console.log(`${status} ${test.month}/${test.day}: ${result} (expected: ${test.expected})`);
});

// Interactive example
console.log('\nExample usage:');
console.log(`getZodiacSign(5, 15) => ${getZodiacSign(5, 15)}`);
