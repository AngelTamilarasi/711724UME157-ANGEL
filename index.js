function capitalizeWords(str) {
    return str
        .split(" ")
        .map(word => word.charAt(0).toUpperCase() + word.slice(1))
        .join(" ");
}

// Example
let str = "hello world from javascript";
console.log(capitalizeWords(str)); 
// Output: "Hello World From Javascript"