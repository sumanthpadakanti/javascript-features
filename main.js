// reverse string
const str = "wonderful";
const reverseString = (str) => {
  return str.split("").reverse().join("");
};
console.log("reversed string", reverseString(str));

const arrofNums = [1, 5, 7, 3, 8, 23, 87, 23, 56, 78];
const numInAsc = [...arrofNums].sort((a, b) => a - b);
const numInDesc = [...arrofNums].sort((a, b) => b - a);
console.log("numbers in asc", numInAsc);
console.log("numbers in desc", numInDesc);
const arrOfStrings = ["z", "g", "a", "b"];
const arrOfObjects = [
  {
    id: 20,
    value: 100,
  },
  {
    id: 5,
    value: 10,
  },
  {
    id: 9,
    value: 12,
  },
  {
    id: 15,
    value: 20,
  },
];
const reverseNumArr = [...arrofNums].reverse();
const reverseStrArr = [...arrOfStrings].reverse();
const reverseArrOfObj = [...arrOfObjects].reverse();
console.log("reverse numbers", reverseNumArr);
console.log("reverse strings", reverseStrArr);
console.log("reverse objects", reverseArrOfObj);
