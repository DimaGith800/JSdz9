// function logItems(arr) {
//     for (let i = 0; i < arr.length; i++) {
//         console.log(`Номер ${i + 1} - ${arr[i]}`);
//     }
// }
// const array = prompt("введіть будь який рядок").split('');
// logItems(array)


// function calculateEngravingPrice(message, pricePerWord) {
//     let messagearr = message.split(' ');
//     return messagearr.length * pricePerWord;
// }
// const messagea = prompt("Введіть повідомлення для гравіювання");
// const priceperword = prompt("Введіть бажану ціну за слово");
// console.log("Ціна за гравіювання", calculateEngravingPrice(messagea, priceperword));


// function findLongestWord(string) {
//     const stringarr = string.split(' ');
//     let longestWord = "";
//     for (let i = 0; i < stringarr.length; i++) {
//         if (stringarr[i].length > longestWord.length) {
//             longestWord = stringarr[i];
//         }
//     }
//     return longestWord;
// }
// console.log(findLongestWord("this is a crafting table ffffffffff"))


// function formatString(string) {
//     if (string.length <= 40) {
//         return string;
//     }
//     else {
//         let stringarr = string.split('')
//         stringarr.splice(42)
//         let newstring = stringarr.join('')
//         newstring += "..."
//         return newstring;
//     }
// }
// console.log(formatString("whjrgehghgkljengklgnkelgklegnelkgjnklgnklegnklegnjlrgnkl"));


// function checkForSpam(message) {
//     message = message.toLowerCase();
//     if (message.includes("spam") || message.includes("sale")) {
//         return true;
//     }
//     else {
//         return false;
//     }
// }
// console.log(checkForSpam("none"))


// const numbers = [];
// while (true) {
//     const input = prompt("Введіть число");
//     if (input === null) {
//         break;
//     }
//     numbers.push(Number(input));
// }
// let total = 0;
// for (let i = 0; i < numbers.length; i++) {
//     total += numbers[i]
// }
// console.log(numbers)
// console.log(total)


// закоментував все бо тут є змінні з однаковими іменами в різних завданнях