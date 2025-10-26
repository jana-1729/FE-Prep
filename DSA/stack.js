/**
 * ============================================
 * STACK - HARD & CORE DSA CONCEPTS
 * ============================================
 * All implementations include time & space complexity analysis
 */

// ============================================
// STACK IMPLEMENTATIONS
// ============================================

/**
 * Stack using Array
 * Time: O(1) for all operations, Space: O(n)
 */
class Stack {
    constructor() {
        this.items = [];
    }
    
    push(element) {
        this.items.push(element);
    }
    
    pop() {
        if (this.isEmpty()) return null;
        return this.items.pop();
    }
    
    peek() {
        if (this.isEmpty()) return null;
        return this.items[this.items.length - 1];
    }
    
    isEmpty() {
        return this.items.length === 0;
    }
    
    size() {
        return this.items.length;
    }
    
    clear() {
        this.items = [];
    }
}

/**
 * Stack using Linked List
 * Time: O(1) for all operations, Space: O(n)
 */
class StackNode {
    constructor(value, next = null) {
        this.value = value;
        this.next = next;
    }
}

class LinkedListStack {
    constructor() {
        this.top = null;
        this.length = 0;
    }
    
    push(value) {
        this.top = new StackNode(value, this.top);
        this.length++;
    }
    
    pop() {
        if (this.isEmpty()) return null;
        const value = this.top.value;
        this.top = this.top.next;
        this.length--;
        return value;
    }
    
    peek() {
        return this.isEmpty() ? null : this.top.value;
    }
    
    isEmpty() {
        return this.length === 0;
    }
    
    size() {
        return this.length;
    }
}

// ============================================
// 1. PARENTHESES & BRACKETS
// ============================================

/**
 * Valid Parentheses
 * Time: O(n), Space: O(n)
 */
function isValid(s) {
    const stack = [];
    const map = { ')': '(', '}': '{', ']': '[' };
    
    for (let char of s) {
        if (char === '(' || char === '{' || char === '[') {
            stack.push(char);
        } else {
            if (stack.length === 0 || stack.pop() !== map[char]) {
                return false;
            }
        }
    }
    return stack.length === 0;
}

/**
 * Longest Valid Parentheses
 * Time: O(n), Space: O(n)
 */
function longestValidParentheses(s) {
    const stack = [-1];
    let maxLength = 0;
    
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            stack.push(i);
        } else {
            stack.pop();
            if (stack.length === 0) {
                stack.push(i);
            } else {
                maxLength = Math.max(maxLength, i - stack[stack.length - 1]);
            }
        }
    }
    return maxLength;
}

/**
 * Remove Invalid Parentheses (Minimum removals)
 * Time: O(n), Space: O(n)
 */
function minRemoveToMakeValid(s) {
    const stack = [];
    const toRemove = new Set();
    
    for (let i = 0; i < s.length; i++) {
        if (s[i] === '(') {
            stack.push(i);
        } else if (s[i] === ')') {
            if (stack.length === 0) {
                toRemove.add(i);
            } else {
                stack.pop();
            }
        }
    }
    
    // Add remaining unmatched '('
    while (stack.length) toRemove.add(stack.pop());
    
    let result = '';
    for (let i = 0; i < s.length; i++) {
        if (!toRemove.has(i)) result += s[i];
    }
    return result;
}

/**
 * Score of Parentheses
 * Time: O(n), Space: O(n)
 */
function scoreOfParentheses(s) {
    const stack = [0];
    
    for (let char of s) {
        if (char === '(') {
            stack.push(0);
        } else {
            const val = stack.pop();
            const newVal = stack.pop() + Math.max(2 * val, 1);
            stack.push(newVal);
        }
    }
    return stack[0];
}

// ============================================
// 2. MONOTONIC STACK
// ============================================

/**
 * Next Greater Element I
 * Time: O(n), Space: O(n)
 */
function nextGreaterElement(nums1, nums2) {
    const map = new Map();
    const stack = [];
    
    for (let num of nums2) {
        while (stack.length && num > stack[stack.length - 1]) {
            map.set(stack.pop(), num);
        }
        stack.push(num);
    }
    
    return nums1.map(num => map.get(num) || -1);
}

/**
 * Next Greater Element II (Circular Array)
 * Time: O(n), Space: O(n)
 */
function nextGreaterElements(nums) {
    const n = nums.length;
    const result = new Array(n).fill(-1);
    const stack = [];
    
    for (let i = 0; i < 2 * n; i++) {
        const num = nums[i % n];
        while (stack.length && num > nums[stack[stack.length - 1]]) {
            result[stack.pop()] = num;
        }
        if (i < n) stack.push(i);
    }
    return result;
}

/**
 * Daily Temperatures (Next Warmer Day)
 * Time: O(n), Space: O(n)
 */
function dailyTemperatures(temperatures) {
    const n = temperatures.length;
    const result = new Array(n).fill(0);
    const stack = [];
    
    for (let i = 0; i < n; i++) {
        while (stack.length && temperatures[i] > temperatures[stack[stack.length - 1]]) {
            const idx = stack.pop();
            result[idx] = i - idx;
        }
        stack.push(i);
    }
    return result;
}

/**
 * Largest Rectangle in Histogram
 * Time: O(n), Space: O(n)
 */
function largestRectangleArea(heights) {
    const stack = [];
    let maxArea = 0;
    heights.push(0);
    
    for (let i = 0; i < heights.length; i++) {
        while (stack.length && heights[i] < heights[stack[stack.length - 1]]) {
            const h = heights[stack.pop()];
            const w = stack.length === 0 ? i : i - stack[stack.length - 1] - 1;
            maxArea = Math.max(maxArea, h * w);
        }
        stack.push(i);
    }
    
    heights.pop();
    return maxArea;
}

/**
 * Maximal Rectangle (2D Histogram)
 * Time: O(m * n), Space: O(n)
 */
function maximalRectangle(matrix) {
    if (!matrix.length) return 0;
    const heights = new Array(matrix[0].length).fill(0);
    let maxArea = 0;
    
    for (let i = 0; i < matrix.length; i++) {
        for (let j = 0; j < matrix[0].length; j++) {
            heights[j] = matrix[i][j] === '1' ? heights[j] + 1 : 0;
        }
        maxArea = Math.max(maxArea, largestRectangleArea([...heights]));
    }
    return maxArea;
}

/**
 * Trapping Rain Water using Stack
 * Time: O(n), Space: O(n)
 */
function trapWithStack(height) {
    const stack = [];
    let water = 0;
    
    for (let i = 0; i < height.length; i++) {
        while (stack.length && height[i] > height[stack[stack.length - 1]]) {
            const top = stack.pop();
            if (stack.length === 0) break;
            
            const distance = i - stack[stack.length - 1] - 1;
            const boundedHeight = Math.min(height[i], height[stack[stack.length - 1]]) - height[top];
            water += distance * boundedHeight;
        }
        stack.push(i);
    }
    return water;
}

/**
 * Sum of Subarray Minimums
 * Time: O(n), Space: O(n)
 */
function sumSubarrayMins(arr) {
    const MOD = 1e9 + 7;
    const n = arr.length;
    const left = new Array(n);  // distance to previous less element
    const right = new Array(n); // distance to next less element
    const stack = [];
    
    // Fill left array
    for (let i = 0; i < n; i++) {
        while (stack.length && arr[stack[stack.length - 1]] > arr[i]) {
            stack.pop();
        }
        left[i] = stack.length === 0 ? i + 1 : i - stack[stack.length - 1];
        stack.push(i);
    }
    
    // Fill right array
    stack.length = 0;
    for (let i = n - 1; i >= 0; i--) {
        while (stack.length && arr[stack[stack.length - 1]] >= arr[i]) {
            stack.pop();
        }
        right[i] = stack.length === 0 ? n - i : stack[stack.length - 1] - i;
        stack.push(i);
    }
    
    // Calculate sum
    let result = 0;
    for (let i = 0; i < n; i++) {
        result = (result + arr[i] * left[i] * right[i]) % MOD;
    }
    return result;
}

// ============================================
// 3. EXPRESSION EVALUATION
// ============================================

/**
 * Basic Calculator (with + - and parentheses)
 * Time: O(n), Space: O(n)
 */
function calculate(s) {
    const stack = [];
    let sign = 1, result = 0, num = 0;
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (char >= '0' && char <= '9') {
            num = num * 10 + parseInt(char);
        } else if (char === '+') {
            result += sign * num;
            num = 0;
            sign = 1;
        } else if (char === '-') {
            result += sign * num;
            num = 0;
            sign = -1;
        } else if (char === '(') {
            stack.push(result);
            stack.push(sign);
            result = 0;
            sign = 1;
        } else if (char === ')') {
            result += sign * num;
            num = 0;
            result *= stack.pop(); // sign before parenthesis
            result += stack.pop(); // result before parenthesis
        }
    }
    return result + sign * num;
}

/**
 * Basic Calculator II (with + - * /)
 * Time: O(n), Space: O(n)
 */
function calculateII(s) {
    const stack = [];
    let num = 0, sign = '+';
    
    for (let i = 0; i < s.length; i++) {
        const char = s[i];
        
        if (char >= '0' && char <= '9') {
            num = num * 10 + parseInt(char);
        }
        
        if ((char !== ' ' && isNaN(char)) || i === s.length - 1) {
            if (sign === '+') stack.push(num);
            else if (sign === '-') stack.push(-num);
            else if (sign === '*') stack.push(stack.pop() * num);
            else if (sign === '/') stack.push(Math.trunc(stack.pop() / num));
            
            sign = char;
            num = 0;
        }
    }
    
    return stack.reduce((sum, val) => sum + val, 0);
}

/**
 * Evaluate Reverse Polish Notation
 * Time: O(n), Space: O(n)
 */
function evalRPN(tokens) {
    const stack = [];
    const operators = new Set(['+', '-', '*', '/']);
    
    for (let token of tokens) {
        if (operators.has(token)) {
            const b = stack.pop();
            const a = stack.pop();
            if (token === '+') stack.push(a + b);
            else if (token === '-') stack.push(a - b);
            else if (token === '*') stack.push(a * b);
            else if (token === '/') stack.push(Math.trunc(a / b));
        } else {
            stack.push(parseInt(token));
        }
    }
    return stack[0];
}

/**
 * Infix to Postfix Conversion
 * Time: O(n), Space: O(n)
 */
function infixToPostfix(expression) {
    const precedence = { '+': 1, '-': 1, '*': 2, '/': 2, '^': 3 };
    const stack = [];
    let result = '';
    
    for (let char of expression) {
        if (char >= '0' && char <= '9' || char >= 'a' && char <= 'z') {
            result += char;
        } else if (char === '(') {
            stack.push(char);
        } else if (char === ')') {
            while (stack.length && stack[stack.length - 1] !== '(') {
                result += stack.pop();
            }
            stack.pop(); // Remove '('
        } else {
            while (stack.length && precedence[stack[stack.length - 1]] >= precedence[char]) {
                result += stack.pop();
            }
            stack.push(char);
        }
    }
    
    while (stack.length) result += stack.pop();
    return result;
}

// ============================================
// 4. SPECIAL STACK PROBLEMS
// ============================================

/**
 * Min Stack - Get minimum in O(1)
 * Time: O(1) for all operations, Space: O(n)
 */
class MinStack {
    constructor() {
        this.stack = [];
        this.minStack = [];
    }
    
    push(val) {
        this.stack.push(val);
        if (this.minStack.length === 0 || val <= this.getMin()) {
            this.minStack.push(val);
        }
    }
    
    pop() {
        const val = this.stack.pop();
        if (val === this.getMin()) {
            this.minStack.pop();
        }
        return val;
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMin() {
        return this.minStack[this.minStack.length - 1];
    }
}

/**
 * Max Stack - Get maximum in O(1)
 * Time: O(1) for all operations, Space: O(n)
 */
class MaxStack {
    constructor() {
        this.stack = [];
        this.maxStack = [];
    }
    
    push(val) {
        this.stack.push(val);
        if (this.maxStack.length === 0 || val >= this.getMax()) {
            this.maxStack.push(val);
        }
    }
    
    pop() {
        const val = this.stack.pop();
        if (val === this.getMax()) {
            this.maxStack.pop();
        }
        return val;
    }
    
    top() {
        return this.stack[this.stack.length - 1];
    }
    
    getMax() {
        return this.maxStack[this.maxStack.length - 1];
    }
}

/**
 * Stack with Increment Operation
 * Time: O(1) for push, pop, peek; O(k) for increment
 * Space: O(n)
 */
class CustomStack {
    constructor(maxSize) {
        this.maxSize = maxSize;
        this.stack = [];
    }
    
    push(x) {
        if (this.stack.length < this.maxSize) {
            this.stack.push(x);
        }
    }
    
    pop() {
        return this.stack.length === 0 ? -1 : this.stack.pop();
    }
    
    increment(k, val) {
        const limit = Math.min(k, this.stack.length);
        for (let i = 0; i < limit; i++) {
            this.stack[i] += val;
        }
    }
}

// ============================================
// 5. STACK SORTING & REARRANGING
// ============================================

/**
 * Sort Stack
 * Time: O(n²), Space: O(n)
 */
function sortStack(stack) {
    const tempStack = [];
    
    while (stack.length) {
        const temp = stack.pop();
        while (tempStack.length && tempStack[tempStack.length - 1] > temp) {
            stack.push(tempStack.pop());
        }
        tempStack.push(temp);
    }
    
    // Transfer back
    while (tempStack.length) {
        stack.push(tempStack.pop());
    }
    return stack;
}

/**
 * Reverse Stack using Recursion
 * Time: O(n²), Space: O(n)
 */
function reverseStack(stack) {
    if (stack.length === 0) return;
    
    const temp = stack.pop();
    reverseStack(stack);
    insertAtBottom(stack, temp);
}

function insertAtBottom(stack, item) {
    if (stack.length === 0) {
        stack.push(item);
        return;
    }
    
    const temp = stack.pop();
    insertAtBottom(stack, item);
    stack.push(temp);
}

// ============================================
// 6. DECODE & ENCODE PROBLEMS
// ============================================

/**
 * Decode String (e.g., "3[a2[c]]" -> "accaccacc")
 * Time: O(n), Space: O(n)
 */
function decodeString(s) {
    const stack = [];
    let currentStr = '';
    let currentNum = 0;
    
    for (let char of s) {
        if (char >= '0' && char <= '9') {
            currentNum = currentNum * 10 + parseInt(char);
        } else if (char === '[') {
            stack.push(currentStr);
            stack.push(currentNum);
            currentStr = '';
            currentNum = 0;
        } else if (char === ']') {
            const num = stack.pop();
            const prevStr = stack.pop();
            currentStr = prevStr + currentStr.repeat(num);
        } else {
            currentStr += char;
        }
    }
    return currentStr;
}

/**
 * Remove K Digits to Get Smallest Number
 * Time: O(n), Space: O(n)
 */
function removeKdigits(num, k) {
    const stack = [];
    
    for (let digit of num) {
        while (stack.length && k > 0 && stack[stack.length - 1] > digit) {
            stack.pop();
            k--;
        }
        stack.push(digit);
    }
    
    // Remove remaining k digits from end
    while (k > 0) {
        stack.pop();
        k--;
    }
    
    // Remove leading zeros
    while (stack.length && stack[0] === '0') {
        stack.shift();
    }
    
    return stack.length === 0 ? '0' : stack.join('');
}

/**
 * Simplify Path (Unix style)
 * Time: O(n), Space: O(n)
 */
function simplifyPath(path) {
    const stack = [];
    const parts = path.split('/');
    
    for (let part of parts) {
        if (part === '' || part === '.') continue;
        else if (part === '..') {
            if (stack.length) stack.pop();
        } else {
            stack.push(part);
        }
    }
    
    return '/' + stack.join('/');
}

// ============================================
// 7. STOCK SPAN & SLIDING WINDOW
// ============================================

/**
 * Stock Span Problem
 * Time: O(n), Space: O(n)
 */
function calculateSpan(prices) {
    const stack = [];
    const spans = [];
    
    for (let i = 0; i < prices.length; i++) {
        while (stack.length && prices[stack[stack.length - 1]] <= prices[i]) {
            stack.pop();
        }
        spans[i] = stack.length === 0 ? i + 1 : i - stack[stack.length - 1];
        stack.push(i);
    }
    return spans;
}

/**
 * Online Stock Span
 * Time: O(1) amortized, Space: O(n)
 */
class StockSpanner {
    constructor() {
        this.stack = []; // [price, span]
    }
    
    next(price) {
        let span = 1;
        while (this.stack.length && this.stack[this.stack.length - 1][0] <= price) {
            span += this.stack.pop()[1];
        }
        this.stack.push([price, span]);
        return span;
    }
}

// ============================================
// 8. ASTEROID COLLISION & SIMILAR
// ============================================

/**
 * Asteroid Collision
 * Time: O(n), Space: O(n)
 */
function asteroidCollision(asteroids) {
    const stack = [];
    
    for (let asteroid of asteroids) {
        let alive = true;
        
        while (alive && asteroid < 0 && stack.length && stack[stack.length - 1] > 0) {
            const top = stack[stack.length - 1];
            if (Math.abs(asteroid) > top) {
                stack.pop();
            } else if (Math.abs(asteroid) === top) {
                stack.pop();
                alive = false;
            } else {
                alive = false;
            }
        }
        
        if (alive) stack.push(asteroid);
    }
    return stack;
}

/**
 * Remove All Adjacent Duplicates in String
 * Time: O(n), Space: O(n)
 */
function removeDuplicates(s) {
    const stack = [];
    
    for (let char of s) {
        if (stack.length && stack[stack.length - 1] === char) {
            stack.pop();
        } else {
            stack.push(char);
        }
    }
    return stack.join('');
}

/**
 * Remove All Adjacent Duplicates in String II (remove k consecutive)
 * Time: O(n), Space: O(n)
 */
function removeDuplicatesII(s, k) {
    const stack = []; // [char, count]
    
    for (let char of s) {
        if (stack.length && stack[stack.length - 1][0] === char) {
            stack[stack.length - 1][1]++;
            if (stack[stack.length - 1][1] === k) {
                stack.pop();
            }
        } else {
            stack.push([char, 1]);
        }
    }
    
    return stack.map(([char, count]) => char.repeat(count)).join('');
}

// ============================================
// 9. BACKTRACKING WITH STACK
// ============================================

/**
 * Generate All Valid Parentheses
 * Time: O(4^n / √n), Space: O(n)
 */
function generateParenthesis(n) {
    const result = [];
    
    function backtrack(current, open, close) {
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }
        
        if (open < n) {
            backtrack(current + '(', open + 1, close);
        }
        if (close < open) {
            backtrack(current + ')', open, close + 1);
        }
    }
    
    backtrack('', 0, 0);
    return result;
}

// ============================================
// EXPORTS
// ============================================
module.exports = {
    Stack, LinkedListStack, StackNode,
    isValid, longestValidParentheses, minRemoveToMakeValid, scoreOfParentheses,
    nextGreaterElement, nextGreaterElements, dailyTemperatures,
    largestRectangleArea, maximalRectangle, trapWithStack, sumSubarrayMins,
    calculate, calculateII, evalRPN, infixToPostfix,
    MinStack, MaxStack, CustomStack,
    sortStack, reverseStack,
    decodeString, removeKdigits, simplifyPath,
    calculateSpan, StockSpanner,
    asteroidCollision, removeDuplicates, removeDuplicatesII,
    generateParenthesis
};

