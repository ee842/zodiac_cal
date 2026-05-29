/**
 * Zodiac sign calculator
 * Determines zodiac sign from a birth date
 */

const ZODIAC_SIGNS = [
  { name: 'Capricorn', start: [12, 22], end: [1, 19] },
  { name: 'Aquarius', start: [1, 20], end: [2, 18] },
  { name: 'Pisces', start: [2, 19], end: [3, 20] },
  { name: 'Aries', start: [3, 21], end: [4, 19] },
  { name: 'Taurus', start: [4, 20], end: [5, 20] },
  { name: 'Gemini', start: [5, 21], end: [6, 20] },
  { name: 'Cancer', start: [6, 21], end: [7, 22] },
  { name: 'Leo', start: [7, 23], end: [8, 22] },
  { name: 'Virgo', start: [8, 23], end: [9, 22] },
  { name: 'Libra', start: [9, 23], end: [10, 22] },
  { name: 'Scorpio', start: [10, 23], end: [11, 21] },
  { name: 'Sagittarius', start: [11, 22], end: [12, 21] }
];

function isValidDate(month, day) {
  const daysInMonth = [31, 29, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
  return day >= 1 && day <= daysInMonth[month - 1];
}

function getZodiacSign(month, day) {
  if (typeof month !== 'number' || typeof day !== 'number') {
    throw new Error('Invalid input: month and day must be numbers');
  }
  if (month < 1 || month > 12) {
    throw new Error('Invalid month: must be 1-12');
  }
  if (!isValidDate(month, day)) {
    throw new Error(`Invalid day: ${month} has only ${[31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31][month - 1]} days`);
  }

  for (const sign of ZODIAC_SIGNS) {
    const [startMonth, startDay] = sign.start;
    const [endMonth, endDay] = sign.end;

    if (startMonth <= endMonth) {
      if (month > startMonth && month < endMonth) {
        return sign.name;
      }
      if (month === startMonth && day >= startDay) {
        return sign.name;
      }
      if (month === endMonth && day <= endDay) {
        return sign.name;
      }
    } else {
      if (month === startMonth && day >= startDay) {
        return sign.name;
      }
      if (month === endMonth && day <= endDay) {
        return sign.name;
      }
    }
  }
}

module.exports = { getZodiacSign };
