const readline = require('readline');
const { getZodiacSign } = require('./zodiac');

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

function askForZodiac() {
  rl.question('\n🔮 Enter birth month (1-12): ', (monthInput) => {
    const month = parseInt(monthInput);
    
    if (isNaN(month) || month < 1 || month > 12) {
      console.log('❌ Invalid month. Please enter a number between 1 and 12.');
      askForZodiac();
      return;
    }

    rl.question('📅 Enter birth day: ', (dayInput) => {
      const day = parseInt(dayInput);
      
      if (isNaN(day)) {
        console.log('❌ Invalid day. Please enter a valid number.');
        askForZodiac();
        return;
      }

      try {
        const sign = getZodiacSign(month, day);
        console.log(`\n✨ Your zodiac sign is: ${sign}`);
        askAgain();
      } catch (error) {
        console.log(`❌ Error: ${error.message}`);
        askForZodiac();
      }
    });
  });
}

function askAgain() {
  rl.question('\n🌙 Check another date? (yes/no): ', (answer) => {
    if (answer.toLowerCase() === 'yes' || answer.toLowerCase() === 'y') {
      askForZodiac();
    } else {
      console.log('\n👋 Thanks for using the Zodiac Sign App!');
      rl.close();
    }
  });
}

console.log('🌟 Welcome to the Zodiac Sign App! 🌟');
askForZodiac();
