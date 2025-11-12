


function reverseLettersInSentence(sentence) {
  // Split the sentence into an array of characters
  const characters = sentence.split('');

  // Reverse the array of characters
  const reversedCharacters = characters.reverse();

  // Join the reversed characters to form the reversed sentence
  const reversedSentence = reversedCharacters.join('');

  return reversedSentence;
}

// Example usage:
const inputSentence = "This is a test sentence.";
const reversedSentence = reverseLettersInSentence(inputSentence);
console.log(reversedSentence);



