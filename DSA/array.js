/**
 * ============================================
 * ARRAY - HARD & CORE DSA CONCEPTS
 * ============================================
 * All implementations include time & space complexity analysis
 */

// ============================================
// 1. TWO POINTER TECHNIQUE
// ============================================

/**
 * Two Sum - Sorted Array
 * Time: O(n), Space: O(1)
 */
function twoSumSorted(arr, target) {
    let left = 0, right = arr.length - 1;
    
    while (left < right) {
        const sum = arr[left] + arr[right];
        if (sum === target) return [left, right];
        else if (sum < target) left++;
        else right--;
    }
    return [-1, -1];
}

/**
 * Three Sum - Find all unique triplets that sum to zero
 * Time: O(n²), Space: O(1) excluding output
 */
function threeSum(nums) {
    nums.sort((a, b) => a - b);
    const result = [];
    
    for (let i = 0; i < nums.length - 2; i++) {
        if (i > 0 && nums[i] === nums[i - 1]) continue; // Skip duplicates
        
        let left = i + 1, right = nums.length - 1;
        while (left < right) {
            const sum = nums[i] + nums[left] + nums[right];
            if (sum === 0) {
                result.push([nums[i], nums[left], nums[right]]);
                while (left < right && nums[left] === nums[left + 1]) left++;
                while (left < right && nums[right] === nums[right - 1]) right--;
                left++;
                right--;
            } else if (sum < 0) left++;
            else right--;
        }
    }
    return result;
}

/**
 * Container With Most Water
 * Time: O(n), Space: O(1)
 */
function maxArea(height) {
    let maxArea = 0;
    let left = 0, right = height.length - 1;
    
    while (left < right) {
        const width = right - left;
        const area = Math.min(height[left], height[right]) * width;
        maxArea = Math.max(maxArea, area);
        
        if (height[left] < height[right]) left++;
        else right--;
    }
    return maxArea;
}

/**
 * Remove Duplicates from Sorted Array (In-place)
 * Time: O(n), Space: O(1)
 */
function removeDuplicates(nums) {
    if (nums.length === 0) return 0;
    let writeIdx = 1;
    
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] !== nums[i - 1]) {
            nums[writeIdx++] = nums[i];
        }
    }
    return writeIdx;
}

// ============================================
// 2. SLIDING WINDOW
// ============================================

/**
 * Maximum Sum Subarray of Size K
 * Time: O(n), Space: O(1)
 */
function maxSumSubarray(arr, k) {
    let maxSum = 0, windowSum = 0;
    
    // Initial window
    for (let i = 0; i < k; i++) {
        windowSum += arr[i];
    }
    maxSum = windowSum;
    
    // Slide the window
    for (let i = k; i < arr.length; i++) {
        windowSum = windowSum - arr[i - k] + arr[i];
        maxSum = Math.max(maxSum, windowSum);
    }
    return maxSum;
}

/**
 * Longest Substring Without Repeating Characters
 * Time: O(n), Space: O(min(n, m)) where m is charset size
 */
function lengthOfLongestSubstring(s) {
    const charSet = new Set();
    let left = 0, maxLength = 0;
    
    for (let right = 0; right < s.length; right++) {
        while (charSet.has(s[right])) {
            charSet.delete(s[left]);
            left++;
        }
        charSet.add(s[right]);
        maxLength = Math.max(maxLength, right - left + 1);
    }
    return maxLength;
}

/**
 * Minimum Window Substring
 * Time: O(m + n), Space: O(m) where m is pattern length
 */
function minWindow(s, t) {
    const need = new Map();
    for (let char of t) need.set(char, (need.get(char) || 0) + 1);
    
    let left = 0, right = 0, formed = 0, required = need.size;
    let minLen = Infinity, minLeft = 0;
    const windowCounts = new Map();
    
    while (right < s.length) {
        const char = s[right];
        windowCounts.set(char, (windowCounts.get(char) || 0) + 1);
        
        if (need.has(char) && windowCounts.get(char) === need.get(char)) {
            formed++;
        }
        
        while (formed === required && left <= right) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minLeft = left;
            }
            
            const leftChar = s[left];
            windowCounts.set(leftChar, windowCounts.get(leftChar) - 1);
            if (need.has(leftChar) && windowCounts.get(leftChar) < need.get(leftChar)) {
                formed--;
            }
            left++;
        }
        right++;
    }
    return minLen === Infinity ? "" : s.substring(minLeft, minLeft + minLen);
}

// ============================================
// 3. KADANE'S ALGORITHM
// ============================================

/**
 * Maximum Subarray Sum
 * Time: O(n), Space: O(1)
 */
function maxSubArray(nums) {
    let maxSum = nums[0], currentSum = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        currentSum = Math.max(nums[i], currentSum + nums[i]);
        maxSum = Math.max(maxSum, currentSum);
    }
    return maxSum;
}

/**
 * Maximum Product Subarray
 * Time: O(n), Space: O(1)
 */
function maxProduct(nums) {
    let maxProd = nums[0], minProd = nums[0], result = nums[0];
    
    for (let i = 1; i < nums.length; i++) {
        if (nums[i] < 0) [maxProd, minProd] = [minProd, maxProd];
        
        maxProd = Math.max(nums[i], maxProd * nums[i]);
        minProd = Math.min(nums[i], minProd * nums[i]);
        result = Math.max(result, maxProd);
    }
    return result;
}

// ============================================
// 4. BINARY SEARCH
// ============================================

/**
 * Binary Search - Classic
 * Time: O(log n), Space: O(1)
 */
function binarySearch(arr, target) {
    let left = 0, right = arr.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (arr[mid] === target) return mid;
        else if (arr[mid] < target) left = mid + 1;
        else right = mid - 1;
    }
    return -1;
}

/**
 * Search in Rotated Sorted Array
 * Time: O(log n), Space: O(1)
 */
function searchRotated(nums, target) {
    let left = 0, right = nums.length - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] === target) return mid;
        
        // Left half is sorted
        if (nums[left] <= nums[mid]) {
            if (target >= nums[left] && target < nums[mid]) right = mid - 1;
            else left = mid + 1;
        }
        // Right half is sorted
        else {
            if (target > nums[mid] && target <= nums[right]) left = mid + 1;
            else right = mid - 1;
        }
    }
    return -1;
}

/**
 * Find Peak Element
 * Time: O(log n), Space: O(1)
 */
function findPeakElement(nums) {
    let left = 0, right = nums.length - 1;
    
    while (left < right) {
        const mid = Math.floor((left + right) / 2);
        if (nums[mid] < nums[mid + 1]) left = mid + 1;
        else right = mid;
    }
    return left;
}

/**
 * Search 2D Matrix
 * Time: O(log(m*n)), Space: O(1)
 */
function searchMatrix(matrix, target) {
    const m = matrix.length, n = matrix[0].length;
    let left = 0, right = m * n - 1;
    
    while (left <= right) {
        const mid = Math.floor((left + right) / 2);
        const midVal = matrix[Math.floor(mid / n)][mid % n];
        
        if (midVal === target) return true;
        else if (midVal < target) left = mid + 1;
        else right = mid - 1;
    }
    return false;
}

// ============================================
// 5. SORTING ALGORITHMS
// ============================================

/**
 * Quick Sort
 * Time: O(n log n) average, O(n²) worst, Space: O(log n)
 */
function quickSort(arr, low = 0, high = arr.length - 1) {
    if (low < high) {
        const pi = partition(arr, low, high);
        quickSort(arr, low, pi - 1);
        quickSort(arr, pi + 1, high);
    }
    return arr;
}

function partition(arr, low, high) {
    const pivot = arr[high];
    let i = low - 1;
    
    for (let j = low; j < high; j++) {
        if (arr[j] < pivot) {
            i++;
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
    }
    [arr[i + 1], arr[high]] = [arr[high], arr[i + 1]];
    return i + 1;
}

/**
 * Merge Sort
 * Time: O(n log n), Space: O(n)
 */
function mergeSort(arr) {
    if (arr.length <= 1) return arr;
    
    const mid = Math.floor(arr.length / 2);
    const left = mergeSort(arr.slice(0, mid));
    const right = mergeSort(arr.slice(mid));
    
    return merge(left, right);
}

function merge(left, right) {
    const result = [];
    let i = 0, j = 0;
    
    while (i < left.length && j < right.length) {
        if (left[i] <= right[j]) result.push(left[i++]);
        else result.push(right[j++]);
    }
    
    return result.concat(left.slice(i)).concat(right.slice(j));
}

/**
 * Heap Sort
 * Time: O(n log n), Space: O(1)
 */
function heapSort(arr) {
    const n = arr.length;
    
    // Build max heap
    for (let i = Math.floor(n / 2) - 1; i >= 0; i--) {
        heapify(arr, n, i);
    }
    
    // Extract elements from heap
    for (let i = n - 1; i > 0; i--) {
        [arr[0], arr[i]] = [arr[i], arr[0]];
        heapify(arr, i, 0);
    }
    return arr;
}

function heapify(arr, n, i) {
    let largest = i;
    const left = 2 * i + 1;
    const right = 2 * i + 2;
    
    if (left < n && arr[left] > arr[largest]) largest = left;
    if (right < n && arr[right] > arr[largest]) largest = right;
    
    if (largest !== i) {
        [arr[i], arr[largest]] = [arr[largest], arr[i]];
        heapify(arr, n, largest);
    }
}

// ============================================
// 6. PREFIX SUM
// ============================================

/**
 * Range Sum Query - Immutable
 * Time: O(n) build, O(1) query, Space: O(n)
 */
class NumArray {
    constructor(nums) {
        this.prefixSum = [0];
        for (let num of nums) {
            this.prefixSum.push(this.prefixSum[this.prefixSum.length - 1] + num);
        }
    }
    
    sumRange(left, right) {
        return this.prefixSum[right + 1] - this.prefixSum[left];
    }
}

/**
 * Subarray Sum Equals K
 * Time: O(n), Space: O(n)
 */
function subarraySum(nums, k) {
    const prefixSumCount = new Map([[0, 1]]);
    let count = 0, sum = 0;
    
    for (let num of nums) {
        sum += num;
        if (prefixSumCount.has(sum - k)) {
            count += prefixSumCount.get(sum - k);
        }
        prefixSumCount.set(sum, (prefixSumCount.get(sum) || 0) + 1);
    }
    return count;
}

/**
 * Product of Array Except Self
 * Time: O(n), Space: O(1) excluding output
 */
function productExceptSelf(nums) {
    const n = nums.length;
    const result = new Array(n);
    
    // Left products
    result[0] = 1;
    for (let i = 1; i < n; i++) {
        result[i] = result[i - 1] * nums[i - 1];
    }
    
    // Right products
    let rightProduct = 1;
    for (let i = n - 1; i >= 0; i--) {
        result[i] *= rightProduct;
        rightProduct *= nums[i];
    }
    
    return result;
}

// ============================================
// 7. ARRAY MANIPULATION
// ============================================

/**
 * Rotate Array - O(n) time, O(1) space
 * Time: O(n), Space: O(1)
 */
function rotateArray(nums, k) {
    k = k % nums.length;
    reverse(nums, 0, nums.length - 1);
    reverse(nums, 0, k - 1);
    reverse(nums, k, nums.length - 1);
}

function reverse(arr, start, end) {
    while (start < end) {
        [arr[start], arr[end]] = [arr[end], arr[start]];
        start++;
        end--;
    }
}

/**
 * Next Permutation
 * Time: O(n), Space: O(1)
 */
function nextPermutation(nums) {
    let i = nums.length - 2;
    
    // Find first decreasing element
    while (i >= 0 && nums[i] >= nums[i + 1]) i--;
    
    if (i >= 0) {
        // Find element just larger than nums[i]
        let j = nums.length - 1;
        while (nums[j] <= nums[i]) j--;
        [nums[i], nums[j]] = [nums[j], nums[i]];
    }
    
    // Reverse the suffix
    reverse(nums, i + 1, nums.length - 1);
}

/**
 * Spiral Matrix
 * Time: O(m*n), Space: O(1) excluding output
 */
function spiralOrder(matrix) {
    const result = [];
    if (!matrix.length) return result;
    
    let top = 0, bottom = matrix.length - 1;
    let left = 0, right = matrix[0].length - 1;
    
    while (top <= bottom && left <= right) {
        // Right
        for (let i = left; i <= right; i++) result.push(matrix[top][i]);
        top++;
        
        // Down
        for (let i = top; i <= bottom; i++) result.push(matrix[i][right]);
        right--;
        
        // Left
        if (top <= bottom) {
            for (let i = right; i >= left; i--) result.push(matrix[bottom][i]);
            bottom--;
        }
        
        // Up
        if (left <= right) {
            for (let i = bottom; i >= top; i--) result.push(matrix[i][left]);
            left++;
        }
    }
    return result;
}

// ============================================
// 8. INTERVAL PROBLEMS
// ============================================

/**
 * Merge Intervals
 * Time: O(n log n), Space: O(n)
 */
function mergeIntervals(intervals) {
    if (intervals.length <= 1) return intervals;
    
    intervals.sort((a, b) => a[0] - b[0]);
    const merged = [intervals[0]];
    
    for (let i = 1; i < intervals.length; i++) {
        const last = merged[merged.length - 1];
        if (intervals[i][0] <= last[1]) {
            last[1] = Math.max(last[1], intervals[i][1]);
        } else {
            merged.push(intervals[i]);
        }
    }
    return merged;
}

/**
 * Insert Interval
 * Time: O(n), Space: O(n)
 */
function insertInterval(intervals, newInterval) {
    const result = [];
    let i = 0;
    
    // Add all intervals before newInterval
    while (i < intervals.length && intervals[i][1] < newInterval[0]) {
        result.push(intervals[i++]);
    }
    
    // Merge overlapping intervals
    while (i < intervals.length && intervals[i][0] <= newInterval[1]) {
        newInterval[0] = Math.min(newInterval[0], intervals[i][0]);
        newInterval[1] = Math.max(newInterval[1], intervals[i][1]);
        i++;
    }
    result.push(newInterval);
    
    // Add remaining intervals
    while (i < intervals.length) {
        result.push(intervals[i++]);
    }
    
    return result;
}

// ============================================
// 9. DUTCH NATIONAL FLAG (3-WAY PARTITIONING)
// ============================================

/**
 * Sort Colors (0, 1, 2)
 * Time: O(n), Space: O(1)
 */
function sortColors(nums) {
    let low = 0, mid = 0, high = nums.length - 1;
    
    while (mid <= high) {
        if (nums[mid] === 0) {
            [nums[low], nums[mid]] = [nums[mid], nums[low]];
            low++;
            mid++;
        } else if (nums[mid] === 1) {
            mid++;
        } else {
            [nums[mid], nums[high]] = [nums[high], nums[mid]];
            high--;
        }
    }
}

// ============================================
// 10. MOORE'S VOTING ALGORITHM
// ============================================

/**
 * Majority Element (> n/2)
 * Time: O(n), Space: O(1)
 */
function majorityElement(nums) {
    let candidate = null, count = 0;
    
    for (let num of nums) {
        if (count === 0) candidate = num;
        count += (num === candidate) ? 1 : -1;
    }
    return candidate;
}

/**
 * Majority Element II (> n/3)
 * Time: O(n), Space: O(1)
 */
function majorityElementII(nums) {
    let candidate1 = null, candidate2 = null;
    let count1 = 0, count2 = 0;
    
    // Find candidates
    for (let num of nums) {
        if (num === candidate1) count1++;
        else if (num === candidate2) count2++;
        else if (count1 === 0) { candidate1 = num; count1 = 1; }
        else if (count2 === 0) { candidate2 = num; count2 = 1; }
        else { count1--; count2--; }
    }
    
    // Verify candidates
    const result = [];
    const threshold = Math.floor(nums.length / 3);
    count1 = count2 = 0;
    
    for (let num of nums) {
        if (num === candidate1) count1++;
        else if (num === candidate2) count2++;
    }
    
    if (count1 > threshold) result.push(candidate1);
    if (count2 > threshold) result.push(candidate2);
    
    return result;
}

// ============================================
// 11. TRAPPING RAIN WATER
// ============================================

/**
 * Trap Rain Water
 * Time: O(n), Space: O(1)
 */
function trap(height) {
    let left = 0, right = height.length - 1;
    let leftMax = 0, rightMax = 0, water = 0;
    
    while (left < right) {
        if (height[left] < height[right]) {
            if (height[left] >= leftMax) leftMax = height[left];
            else water += leftMax - height[left];
            left++;
        } else {
            if (height[right] >= rightMax) rightMax = height[right];
            else water += rightMax - height[right];
            right--;
        }
    }
    return water;
}

// ============================================
// 12. STOCK PROBLEMS
// ============================================

/**
 * Best Time to Buy and Sell Stock
 * Time: O(n), Space: O(1)
 */
function maxProfit(prices) {
    let minPrice = Infinity, maxProfit = 0;
    
    for (let price of prices) {
        minPrice = Math.min(minPrice, price);
        maxProfit = Math.max(maxProfit, price - minPrice);
    }
    return maxProfit;
}

/**
 * Best Time to Buy and Sell Stock II (Multiple Transactions)
 * Time: O(n), Space: O(1)
 */
function maxProfitII(prices) {
    let profit = 0;
    
    for (let i = 1; i < prices.length; i++) {
        if (prices[i] > prices[i - 1]) {
            profit += prices[i] - prices[i - 1];
        }
    }
    return profit;
}

// ============================================
// 13. MONOTONIC STACK PROBLEMS
// ============================================

/**
 * Next Greater Element
 * Time: O(n), Space: O(n)
 */
function nextGreaterElement(nums) {
    const result = new Array(nums.length).fill(-1);
    const stack = [];
    
    for (let i = 0; i < nums.length; i++) {
        while (stack.length && nums[i] > nums[stack[stack.length - 1]]) {
            const idx = stack.pop();
            result[idx] = nums[i];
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

// ============================================
// EXPORTS (if using modules)
// ============================================
module.exports = {
    twoSumSorted, threeSum, maxArea, removeDuplicates,
    maxSumSubarray, lengthOfLongestSubstring, minWindow,
    maxSubArray, maxProduct,
    binarySearch, searchRotated, findPeakElement, searchMatrix,
    quickSort, mergeSort, heapSort,
    NumArray, subarraySum, productExceptSelf,
    rotateArray, nextPermutation, spiralOrder,
    mergeIntervals, insertInterval,
    sortColors, majorityElement, majorityElementII,
    trap, maxProfit, maxProfitII,
    nextGreaterElement, largestRectangleArea
};

