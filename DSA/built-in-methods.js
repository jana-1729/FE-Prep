/**
 * ============================================
 * JAVASCRIPT BUILT-IN METHODS
 * Complete Reference for Array & String Methods
 * ============================================
 */

// ============================================
// ARRAY METHODS
// ============================================

console.log('=== ARRAY METHODS ===\n');

// 1. MUTATING METHODS (Modify original array)

// push() - Adds elements to end - Time: O(1)
const arr1 = [1, 2, 3];
arr1.push(4, 5); // [1, 2, 3, 4, 5]
console.log('push():', arr1);

// pop() - Removes last element - Time: O(1)
const arr2 = [1, 2, 3];
const popped = arr2.pop(); // Returns 3
console.log('pop():', arr2, 'removed:', popped);

// unshift() - Adds elements to beginning - Time: O(n)
const arr3 = [1, 2, 3];
arr3.unshift(0, -1); // [-1, 0, 1, 2, 3]
console.log('unshift():', arr3);

// shift() - Removes first element - Time: O(n)
const arr4 = [1, 2, 3];
const shifted = arr4.shift(); // Returns 1
console.log('shift():', arr4, 'removed:', shifted);

// splice() - Adds/removes elements - Time: O(n)
const arr5 = [1, 2, 3, 4, 5];
arr5.splice(2, 1, 'a', 'b'); // [1, 2, 'a', 'b', 4, 5]
console.log('splice():', arr5);

// reverse() - Reverses array - Time: O(n)
const arr6 = [1, 2, 3];
arr6.reverse(); // [3, 2, 1]
console.log('reverse():', arr6);

// sort() - Sorts array - Time: O(n log n)
const arr7 = [3, 1, 4, 1, 5];
arr7.sort((a, b) => a - b); // [1, 1, 3, 4, 5]
console.log('sort():', arr7);

// fill() - Fills with static value - Time: O(n)
const arr8 = [1, 2, 3, 4];
arr8.fill(0, 1, 3); // [1, 0, 0, 4]
console.log('fill():', arr8);

// copyWithin() - Copies part of array - Time: O(n)
const arr9 = [1, 2, 3, 4, 5];
arr9.copyWithin(0, 3); // [4, 5, 3, 4, 5]
console.log('copyWithin():', arr9);

console.log('\n');

// 2. NON-MUTATING METHODS (Return new array/value)

// concat() - Merges arrays - Time: O(n)
const arr10 = [1, 2];
const result1 = arr10.concat([3, 4], [5]); // [1, 2, 3, 4, 5]
console.log('concat():', result1);

// slice() - Shallow copy portion - Time: O(n)
const arr11 = [1, 2, 3, 4, 5];
const result2 = arr11.slice(1, 4); // [2, 3, 4]
console.log('slice():', result2);

// join() - Creates string - Time: O(n)
const arr12 = ['Hello', 'World'];
const result3 = arr12.join(' '); // "Hello World"
console.log('join():', result3);

// toString() - Converts to string - Time: O(n)
const arr13 = [1, 2, 3];
const result4 = arr13.toString(); // "1,2,3"
console.log('toString():', result4);

// toLocaleString() - Locale string - Time: O(n)
const arr14 = [new Date(), 1234.56];
const result5 = arr14.toLocaleString(); 
console.log('toLocaleString():', result5);

// indexOf() - First index of element - Time: O(n)
const arr15 = [1, 2, 3, 2, 1];
const result6 = arr15.indexOf(2); // 1
console.log('indexOf():', result6);

// lastIndexOf() - Last index of element - Time: O(n)
const arr16 = [1, 2, 3, 2, 1];
const result7 = arr16.lastIndexOf(2); // 3
console.log('lastIndexOf():', result7);

// includes() - Checks if contains - Time: O(n)
const arr17 = [1, 2, 3];
const result8 = arr17.includes(2); // true
console.log('includes():', result8);

console.log('\n');

// 3. ITERATION METHODS

// forEach() - Executes function - Time: O(n)
const arr18 = [1, 2, 3];
arr18.forEach((val, idx, arr) => console.log('forEach:', val, 'at', idx));

// map() - Creates new array - Time: O(n)
const arr19 = [1, 2, 3];
const result9 = arr19.map(x => x * 2); // [2, 4, 6]
console.log('map():', result9);

// filter() - Filters elements - Time: O(n)
const arr20 = [1, 2, 3, 4, 5];
const result10 = arr20.filter(x => x > 2); // [3, 4, 5]
console.log('filter():', result10);

// reduce() - Reduces to single value - Time: O(n)
const arr21 = [1, 2, 3, 4];
const result11 = arr21.reduce((acc, val) => acc + val, 0); // 10
console.log('reduce():', result11);

// reduceRight() - Reduces from right - Time: O(n)
const arr22 = ['a', 'b', 'c'];
const result12 = arr22.reduceRight((acc, val) => acc + val); // "cba"
console.log('reduceRight():', result12);

// find() - First matching element - Time: O(n)
const arr23 = [1, 2, 3, 4];
const result13 = arr23.find(x => x > 2); // 3
console.log('find():', result13);

// findIndex() - First matching index - Time: O(n)
const arr24 = [1, 2, 3, 4];
const result14 = arr24.findIndex(x => x > 2); // 2
console.log('findIndex():', result14);

// findLast() - Last matching element - Time: O(n)
const arr25 = [1, 2, 3, 4, 3];
const result15 = arr25.findLast ? arr25.findLast(x => x === 3) : 'not supported'; // 3
console.log('findLast():', result15);

// findLastIndex() - Last matching index - Time: O(n)
const arr26 = [1, 2, 3, 4, 3];
const result16 = arr26.findLastIndex ? arr26.findLastIndex(x => x === 3) : 'not supported'; // 4
console.log('findLastIndex():', result16);

// some() - Tests if any passes - Time: O(n)
const arr27 = [1, 2, 3];
const result17 = arr27.some(x => x > 2); // true
console.log('some():', result17);

// every() - Tests if all pass - Time: O(n)
const arr28 = [1, 2, 3];
const result18 = arr28.every(x => x > 0); // true
console.log('every():', result18);

// flat() - Flattens array - Time: O(n)
const arr29 = [1, [2, [3, [4]]]];
const result19 = arr29.flat(2); // [1, 2, 3, [4]]
console.log('flat():', result19);

// flatMap() - Maps then flattens - Time: O(n)
const arr30 = [1, 2, 3];
const result20 = arr30.flatMap(x => [x, x * 2]); // [1, 2, 2, 4, 3, 6]
console.log('flatMap():', result20);

console.log('\n');

// 4. STATIC METHODS

// Array.isArray() - Checks if array - Time: O(1)
const result21 = Array.isArray([1, 2]); // true
console.log('Array.isArray():', result21);

// Array.from() - Creates array from iterable - Time: O(n)
const result22 = Array.from('hello'); // ['h', 'e', 'l', 'l', 'o']
console.log('Array.from():', result22);

// Array.of() - Creates array from arguments - Time: O(n)
const result23 = Array.of(1, 2, 3); // [1, 2, 3]
console.log('Array.of():', result23);

console.log('\n');

// 5. ACCESSOR METHODS

// entries() - Iterator of key/value pairs - Time: O(1) to create
const arr31 = ['a', 'b', 'c'];
for (let [index, value] of arr31.entries()) {
    console.log('entries():', index, value);
}

// keys() - Iterator of keys - Time: O(1) to create
const arr32 = ['a', 'b', 'c'];
console.log('keys():', Array.from(arr32.keys())); // [0, 1, 2]

// values() - Iterator of values - Time: O(1) to create
const arr33 = ['a', 'b', 'c'];
console.log('values():', Array.from(arr33.values())); // ['a', 'b', 'c']

// at() - Element at index (supports negative) - Time: O(1)
const arr34 = [1, 2, 3, 4];
const result24 = arr34.at(-1); // 4
console.log('at():', result24);

console.log('\n\n=== STRING METHODS ===\n');

// ============================================
// STRING METHODS
// ============================================

// 1. CASE CONVERSION

// toLowerCase() - Converts to lowercase - Time: O(n)
const str1 = "HELLO";
console.log('toLowerCase():', str1.toLowerCase()); // "hello"

// toUpperCase() - Converts to uppercase - Time: O(n)
const str2 = "hello";
console.log('toUpperCase():', str2.toUpperCase()); // "HELLO"

// toLocaleLowerCase() - Locale lowercase - Time: O(n)
const str3 = "İSTANBUL";
console.log('toLocaleLowerCase():', str3.toLocaleLowerCase('tr')); // "istanbul"

// toLocaleUpperCase() - Locale uppercase - Time: O(n)
const str4 = "istanbul";
console.log('toLocaleUpperCase():', str4.toLocaleUpperCase('tr')); // "İSTANBUL"

console.log('\n');

// 2. SEARCH & MATCH

// indexOf() - First occurrence - Time: O(n*m)
const str5 = "hello world";
console.log('indexOf():', str5.indexOf('o')); // 4

// lastIndexOf() - Last occurrence - Time: O(n*m)
const str6 = "hello world";
console.log('lastIndexOf():', str6.lastIndexOf('o')); // 7

// search() - Searches with regex - Time: O(n)
const str7 = "hello world";
console.log('search():', str7.search(/world/)); // 6

// match() - Matches regex - Time: O(n)
const str8 = "hello world";
console.log('match():', str8.match(/o/g)); // ['o', 'o']

// matchAll() - All matches iterator - Time: O(n)
const str9 = "test1test2";
const matches = Array.from(str9.matchAll(/test(\d)/g));
console.log('matchAll():', matches.map(m => m[0])); // ['test1', 'test2']

// includes() - Contains substring - Time: O(n*m)
const str10 = "hello world";
console.log('includes():', str10.includes('world')); // true

// startsWith() - Starts with string - Time: O(m)
const str11 = "hello world";
console.log('startsWith():', str11.startsWith('hello')); // true

// endsWith() - Ends with string - Time: O(m)
const str12 = "hello world";
console.log('endsWith():', str12.endsWith('world')); // true

console.log('\n');

// 3. EXTRACTION

// charAt() - Character at index - Time: O(1)
const str13 = "hello";
console.log('charAt():', str13.charAt(1)); // "e"

// charCodeAt() - Unicode at index - Time: O(1)
const str14 = "hello";
console.log('charCodeAt():', str14.charCodeAt(1)); // 101

// codePointAt() - Code point at index - Time: O(1)
const str15 = "😀";
console.log('codePointAt():', str15.codePointAt(0)); // 128512

// at() - Character at index (negative ok) - Time: O(1)
const str16 = "hello";
console.log('at():', str16.at(-1)); // "o"

// slice() - Extracts section - Time: O(n)
const str17 = "hello world";
console.log('slice():', str17.slice(0, 5)); // "hello"

// substring() - Extracts between indices - Time: O(n)
const str18 = "hello world";
console.log('substring():', str18.substring(6, 11)); // "world"

// substr() - Extracts from start (deprecated) - Time: O(n)
const str19 = "hello world";
console.log('substr():', str19.substr(6, 5)); // "world"

console.log('\n');

// 4. MODIFICATION (Returns new string)

// concat() - Concatenates strings - Time: O(n)
const str20 = "hello";
console.log('concat():', str20.concat(' ', 'world')); // "hello world"

// repeat() - Repeats string - Time: O(n)
const str21 = "abc";
console.log('repeat():', str21.repeat(3)); // "abcabcabc"

// replace() - Replaces first match - Time: O(n)
const str22 = "hello world";
console.log('replace():', str22.replace('world', 'there')); // "hello there"

// replaceAll() - Replaces all matches - Time: O(n)
const str23 = "test test test";
console.log('replaceAll():', str23.replaceAll('test', 'demo')); // "demo demo demo"

// split() - Splits into array - Time: O(n)
const str24 = "a,b,c";
console.log('split():', str24.split(',')); // ['a', 'b', 'c']

// trim() - Removes whitespace - Time: O(n)
const str25 = "  hello  ";
console.log('trim():', str25.trim()); // "hello"

// trimStart() / trimLeft() - Removes left whitespace - Time: O(n)
const str26 = "  hello";
console.log('trimStart():', str26.trimStart()); // "hello"

// trimEnd() / trimRight() - Removes right whitespace - Time: O(n)
const str27 = "hello  ";
console.log('trimEnd():', str27.trimEnd()); // "hello"

// padStart() - Pads from start - Time: O(n)
const str28 = "5";
console.log('padStart():', str28.padStart(3, '0')); // "005"

// padEnd() - Pads from end - Time: O(n)
const str29 = "5";
console.log('padEnd():', str29.padEnd(3, '0')); // "500"

console.log('\n');

// 5. COMPARISON

// localeCompare() - Compares strings - Time: O(n)
const str30 = "a";
console.log('localeCompare():', str30.localeCompare("b")); // -1

console.log('\n');

// 6. CONVERSION

// toString() - Converts to string - Time: O(1)
const str31 = String(123);
console.log('toString():', str31.toString()); // "123"

// valueOf() - Returns primitive value - Time: O(1)
const str32 = new String("hello");
console.log('valueOf():', str32.valueOf()); // "hello"

console.log('\n');

// 7. TEMPLATE & FORMATTING

// normalize() - Unicode normalization - Time: O(n)
const str33 = "\u0041\u006d\u00e9\u006c\u0069\u0065";
console.log('normalize():', str33.normalize('NFC'));

console.log('\n');

// 8. STATIC METHODS

// String.fromCharCode() - Creates from UTF-16 - Time: O(n)
console.log('String.fromCharCode():', String.fromCharCode(72, 101, 108, 108, 111)); // "Hello"

// String.fromCodePoint() - Creates from code points - Time: O(n)
console.log('String.fromCodePoint():', String.fromCodePoint(128512)); // "😀"

// String.raw() - Raw string template - Time: O(n)
console.log('String.raw():', String.raw`Hello\nWorld`); // "Hello\nWorld"

console.log('\n');

// 9. ITERATION

// [Symbol.iterator] - String iterator
const str34 = "abc";
for (let char of str34) {
    console.log('[Symbol.iterator]:', char);
}

console.log('\n');

// ============================================
// ADVANCED ARRAY METHODS
// ============================================

console.log('=== ADVANCED PATTERNS ===\n');

// Chaining methods
const nums = [1, 2, 3, 4, 5];
const result = nums
    .filter(x => x > 2)
    .map(x => x * 2)
    .reduce((acc, val) => acc + val, 0);
console.log('Chained:', result); // 24

// Array destructuring with methods
const [first, second, ...rest] = [1, 2, 3, 4, 5];
console.log('Destructuring:', first, second, rest);

// Spread operator
const arr1Copy = [...arr1, 6, 7];
console.log('Spread:', arr1Copy);

// Array.from with map function
const squares = Array.from({length: 5}, (_, i) => i * i);
console.log('Array.from with map:', squares);

// Using reduce for grouping
const people = [
    {name: 'Alice', age: 21},
    {name: 'Bob', age: 21},
    {name: 'Charlie', age: 22}
];
const grouped = people.reduce((acc, person) => {
    (acc[person.age] = acc[person.age] || []).push(person.name);
    return acc;
}, {});
console.log('Grouped:', grouped);

console.log('\n=== END ===');

// ============================================
// COMPLEXITY SUMMARY
// ============================================

/**
 * ARRAY TIME COMPLEXITIES:
 * - Access: O(1)
 * - Push/Pop: O(1)
 * - Shift/Unshift: O(n)
 * - Splice: O(n)
 * - Slice/Concat: O(n)
 * - IndexOf/Includes: O(n)
 * - Sort: O(n log n)
 * - Map/Filter/Reduce: O(n)
 * 
 * STRING TIME COMPLEXITIES:
 * - Access: O(1)
 * - Slice/Substring: O(n)
 * - IndexOf/Includes: O(n*m) worst case
 * - Split: O(n)
 * - Replace: O(n)
 * - Trim: O(n)
 * - ToUpperCase/ToLowerCase: O(n)
 */

