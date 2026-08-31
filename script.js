function firstNonRepeatedChar(str) {
 // Write your code here
	 const map = new Map();

    // Count characters
    for (let char of str) {
        if (map.has(char)) {
            map.set(char, map.get(char) + 1);
        } else {
            map.set(char, 1);
        }
    }

    // Find first character with count 1
    for (let char of str) {
        if (map.get(char) === 1) {
            return char;
        }
    }

    return null;
}
// const input = prompt("Enter a string");
// alert(firstNonRepeatedChar(input)); 
