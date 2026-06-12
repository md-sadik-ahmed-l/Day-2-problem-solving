// Problem 8: Check Palindrome  [Easy]
// Description: Write a function isPalindrome(str) that returns true if the string reads the same forwards and backwards.
// Example:
// Input: 'racecar'  → Output: trueInput: 'hello'    → Output: false
// Hint: Compare the string to its reverse.



const isPalindrome = (s) => {



    const a = s.split('').reverse().join('')

    if(a===s){
        return true

    }
    return false
}

console.log(isPalindrome('sadik'))