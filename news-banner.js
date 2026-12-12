import randomInt from "/random/randomNumber.js";
// credits to google gemini 3.5 flash for coding almost all of this one script

function checkNewsUpdate(targetMonthDay, newMessage) {
  const today = new Date();
  const Year = today.getFullYear(); // This fetches 2026 (or whatever year it is!)
  let Message = newMessage.replace(/\{YEAR\}/g, Year.toString());

  // We combine the current year with your Month-Day to make a real date
  // Your input should be "MM-DD" (Example: "12-25")
  const switchDate = new Date(`${Year}-${targetMonthDay}T00:00:00`);
  const banner = document.getElementById("news-banner");

  // If today is equal to the switch date, update the banner!
  if (today.getMonth() === switchDate.getMonth() && today.getDate() === switchDate.getDate()) {
    if (banner) {
      banner.textContent = Message;
    }
  }
  else {
    if (banner) {
      let noNewsMsgs = ["No news today.", "There isn't any news today.", "There is no news today.", "No news."];
      banner.textContent = noNewsMsgs[randomInt(noNewsMsgs.length)];
    }
  }
  const number = randomInt(3);
  if (number == 1) {
    const emojis = ["📰", "😮"];
    banner.textContent += emojis[randomInt(emojis.length)];
  } else if (number == 2) {
    const emojis = ["📰", "😮"];
    banner.textContent = emojis[randomInt(emojis.length)] + banner.textContent;
  }
}

// HOW TO USE THE MAGIC:
// Just put the Month and the Day. The script handles the year!
// checkNewsUpdate("MM-DD", "Your Epic Message");
checkNewsUpdate("01-01", "NEW YEAR {YEAR}");
// Example: Updates for the banner test!
checkNewsUpdate("01-30", "🚀 News banner testing! 🚀");

checkNewsUpdate("02-14", "happy valentine's day");

checkNewsUpdate("03-14", "3.14159265 this is PI π");

checkNewsUpdate("03-17", "the leprechauns are hiding");

checkNewsUpdate("04-01", "APRIL FOOLS MAN AHHAHAHAHAHHAHAHAHAHHAHAHAHHAHAHAHHAHAHAHAHA IM LAUGHING AT YOU BECAUSE THIS PRANK IS SO FUNNY I CANNOT STOP LAUGHING HAHAHAHHAHAHAHAHHAHAHAHHAHAHAHAHAHAHHAHAHHAHAHAH GET RICKROLLED");

checkNewsUpdate("04-19", "Today is when we hit 1000 commits!");

checkNewsUpdate("05-24", "Dogebot is now a thing!");

checkNewsUpdate("08-06", "another year of this site");
// Example: Updates the banner on Christmas Day!

// Example: Updates the banner for Halloween!
checkNewsUpdate("10-31", "🎃 Halloween time! 🎃");

checkNewsUpdate("11-20", "placeholder year test its {YEAR}");

checkNewsUpdate("12-12", "test news");

checkNewsUpdate("12-25", "🌲 Christmas time! 🌲");

checkNewsUpdate("12-31", "NEW YEAR'S EVE");
