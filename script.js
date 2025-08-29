let nums = [12, 7, 5, 64, 23, 90, 11, 2];

let evenNumbers = [];
let oddNumbers = [];

for (let i = 0; i < nums.length; i++) {
    if (nums[i] % 2 === 0) {
        evenNumbers.push(nums[i]);
    } else {
        oddNumbers.push(nums[i]);
    }
}

console.log("Even Numbers:", evenNumbers);
console.log("Odd Numbers:", oddNumbers);

// que 2 

let arr = [45, 12, 78, 34, 90, 11];

let maximum = Math.max(...arr);
let minimum = Math.min(...arr);

console.log("Maximum:", maximum);
console.log("Minimum:", minimum);


//que 3
 let fruits = ["apple", "mango", "apple", "orange", "mango", "apple"];

let frequency = {};

for (let fruit of fruits) {
    if (frequency[fruit]) {
        frequency[fruit] += 1;
    } else {
        frequency[fruit] = 1;
    }
}

for (let key in frequency) {
    console.log(`${key} → ${frequency[key]}`);
}



// que 4 

let arr1 = [1, 2, 3, 4];
let arr2 = [3, 4, 5, 6];


let mergedUnique = [...new Set([...arr1, ...arr2])];

console.log("Merged Unique Array:", mergedUnique);


// que 5

let numbers = [10, 20, 4, 45, 99, 99];


let uniqueNums = [...new Set(numbers)];


uniqueNums.sort((a, b) => b - a);


let secondLargest = uniqueNums[1];

console.log("Second Largest Number:", secondLargest);


// que 6


let arr = [0, "hello", false, 42, "", null, "world", undefined, NaN, true];

let cleanedArray = arr.filter(Boolean);

console.log("Cleaned Array:", cleanedArray);
