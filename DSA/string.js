/**
 * ============================================
 * STRING - HARD & CORE DSA CONCEPTS
 * ============================================
 */

// ============================================
// 1. PALINDROME PROBLEMS
// ============================================

// Time: O(n), Space: O(1)
function isPalindrome(s) {
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) return false;
        left++;
        right--;
    }
    return true;
}

// Time: O(n), Space: O(1)
function validPalindrome(s) {
    const check = (l, r) => {
        while (l < r) {
            if (s[l] !== s[r]) return false;
            l++;
            r--;
        }
        return true;
    };
    
    let left = 0, right = s.length - 1;
    while (left < right) {
        if (s[left] !== s[right]) {
            return check(left + 1, right) || check(left, right - 1);
        }
        left++;
        right--;
    }
    return true;
}

// Time: O(n²), Space: O(n²)
function longestPalindrome(s) {
    const n = s.length;
    const dp = Array(n).fill(0).map(() => Array(n).fill(false));
    let start = 0, maxLen = 1;
    
    for (let i = 0; i < n; i++) dp[i][i] = true;
    
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {
            const j = i + len - 1;
            if (s[i] === s[j]) {
                if (len === 2 || dp[i+1][j-1]) {
                    dp[i][j] = true;
                    start = i;
                    maxLen = len;
                }
            }
        }
    }
    return s.substring(start, start + maxLen);
}

// Expand around center - Time: O(n²), Space: O(1)
function longestPalindromicSubstring(s) {
    let start = 0, maxLen = 0;
    
    const expandAroundCenter = (left, right) => {
        while (left >= 0 && right < s.length && s[left] === s[right]) {
            left--;
            right++;
        }
        const len = right - left - 1;
        if (len > maxLen) {
            maxLen = len;
            start = left + 1;
        }
    };
    
    for (let i = 0; i < s.length; i++) {
        expandAroundCenter(i, i);     // odd length
        expandAroundCenter(i, i + 1); // even length
    }
    return s.substring(start, start + maxLen);
}

// Time: O(n²), Space: O(n²)
function countSubstrings(s) {
    const n = s.length;
    const dp = Array(n).fill(0).map(() => Array(n).fill(false));
    let count = 0;
    
    for (let i = 0; i < n; i++) {
        dp[i][i] = true;
        count++;
    }
    
    for (let len = 2; len <= n; len++) {
        for (let i = 0; i <= n - len; i++) {
            const j = i + len - 1;
            if (s[i] === s[j]) {
                if (len === 2 || dp[i+1][j-1]) {
                    dp[i][j] = true;
                    count++;
                }
            }
        }
    }
    return count;
}

// ============================================
// 2. ANAGRAM PROBLEMS
// ============================================

// Time: O(n log n), Space: O(1)
function isAnagram(s, t) {
    if (s.length !== t.length) return false;
    return s.split('').sort().join('') === t.split('').sort().join('');
}

// Time: O(n), Space: O(1) - assuming fixed alphabet
function isAnagramOptimal(s, t) {
    if (s.length !== t.length) return false;
    const count = new Array(26).fill(0);
    for (let i = 0; i < s.length; i++) {
        count[s.charCodeAt(i) - 97]++;
        count[t.charCodeAt(i) - 97]--;
    }
    return count.every(c => c === 0);
}

// Time: O(n * k log k), Space: O(nk) where k is avg string length
function groupAnagrams(strs) {
    const map = new Map();
    for (let str of strs) {
        const key = str.split('').sort().join('');
        if (!map.has(key)) map.set(key, []);
        map.get(key).push(str);
    }
    return Array.from(map.values());
}

// Time: O(n), Space: O(n)
function findAnagrams(s, p) {
    const result = [];
    if (s.length < p.length) return result;
    
    const pCount = new Array(26).fill(0);
    const sCount = new Array(26).fill(0);
    
    for (let char of p) pCount[char.charCodeAt(0) - 97]++;
    
    for (let i = 0; i < s.length; i++) {
        sCount[s.charCodeAt(i) - 97]++;
        if (i >= p.length) sCount[s.charCodeAt(i - p.length) - 97]--;
        if (i >= p.length - 1 && arraysEqual(pCount, sCount)) {
            result.push(i - p.length + 1);
        }
    }
    return result;
}

function arraysEqual(a, b) {
    for (let i = 0; i < a.length; i++) {
        if (a[i] !== b[i]) return false;
    }
    return true;
}

// ============================================
// 3. SUBSTRING PROBLEMS
// ============================================

// Time: O(n), Space: O(min(n, m))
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

// Time: O(n), Space: O(k) where k is charset size
function lengthOfLongestSubstringKDistinct(s, k) {
    const map = new Map();
    let left = 0, maxLen = 0;
    
    for (let right = 0; right < s.length; right++) {
        map.set(s[right], (map.get(s[right]) || 0) + 1);
        
        while (map.size > k) {
            map.set(s[left], map.get(s[left]) - 1);
            if (map.get(s[left]) === 0) map.delete(s[left]);
            left++;
        }
        maxLen = Math.max(maxLen, right - left + 1);
    }
    return maxLen;
}

// Time: O(m + n), Space: O(m)
function minWindow(s, t) {
    const need = new Map();
    for (let char of t) need.set(char, (need.get(char) || 0) + 1);
    
    let left = 0, formed = 0, required = need.size;
    let minLen = Infinity, minLeft = 0;
    const windowCounts = new Map();
    
    for (let right = 0; right < s.length; right++) {
        const char = s[right];
        windowCounts.set(char, (windowCounts.get(char) || 0) + 1);
        
        if (need.has(char) && windowCounts.get(char) === need.get(char)) formed++;
        
        while (formed === required && left <= right) {
            if (right - left + 1 < minLen) {
                minLen = right - left + 1;
                minLeft = left;
            }
            
            const leftChar = s[left];
            windowCounts.set(leftChar, windowCounts.get(leftChar) - 1);
            if (need.has(leftChar) && windowCounts.get(leftChar) < need.get(leftChar)) formed--;
            left++;
        }
    }
    return minLen === Infinity ? "" : s.substring(minLeft, minLeft + minLen);
}

// ============================================
// 4. STRING MATCHING (KMP, RABIN-KARP)
// ============================================

// KMP - Time: O(n + m), Space: O(m)
function strStr(haystack, needle) {
    if (needle.length === 0) return 0;
    
    const lps = computeLPS(needle);
    let i = 0, j = 0;
    
    while (i < haystack.length) {
        if (haystack[i] === needle[j]) {
            i++;
            j++;
        }
        if (j === needle.length) return i - j;
        else if (i < haystack.length && haystack[i] !== needle[j]) {
            if (j !== 0) j = lps[j - 1];
            else i++;
        }
    }
    return -1;
}

function computeLPS(pattern) {
    const lps = new Array(pattern.length).fill(0);
    let len = 0, i = 1;
    
    while (i < pattern.length) {
        if (pattern[i] === pattern[len]) {
            len++;
            lps[i] = len;
            i++;
        } else {
            if (len !== 0) len = lps[len - 1];
            else {
                lps[i] = 0;
                i++;
            }
        }
    }
    return lps;
}

// Rabin-Karp - Time: O(n), Space: O(1)
function rabinKarp(text, pattern) {
    const n = text.length, m = pattern.length;
    const prime = 101, d = 256;
    let h = 1, p = 0, t = 0;
    
    for (let i = 0; i < m - 1; i++) h = (h * d) % prime;
    
    for (let i = 0; i < m; i++) {
        p = (d * p + pattern.charCodeAt(i)) % prime;
        t = (d * t + text.charCodeAt(i)) % prime;
    }
    
    for (let i = 0; i <= n - m; i++) {
        if (p === t) {
            let match = true;
            for (let j = 0; j < m; j++) {
                if (text[i + j] !== pattern[j]) {
                    match = false;
                    break;
                }
            }
            if (match) return i;
        }
        
        if (i < n - m) {
            t = (d * (t - text.charCodeAt(i) * h) + text.charCodeAt(i + m)) % prime;
            if (t < 0) t += prime;
        }
    }
    return -1;
}

// ============================================
// 5. SUBSEQUENCE PROBLEMS
// ============================================

// Time: O(n), Space: O(1)
function isSubsequence(s, t) {
    let i = 0;
    for (let j = 0; j < t.length && i < s.length; j++) {
        if (s[i] === t[j]) i++;
    }
    return i === s.length;
}

// Time: O(m * n), Space: O(m * n)
function longestCommonSubsequence(text1, text2) {
    const m = text1.length, n = text2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (text1[i-1] === text2[j-1]) {
                dp[i][j] = dp[i-1][j-1] + 1;
            } else {
                dp[i][j] = Math.max(dp[i-1][j], dp[i][j-1]);
            }
        }
    }
    return dp[m][n];
}

// Time: O(n²), Space: O(n²)
function longestPalindromeSubseq(s) {
    const n = s.length;
    const dp = Array(n).fill(0).map(() => Array(n).fill(0));
    
    for (let i = n - 1; i >= 0; i--) {
        dp[i][i] = 1;
        for (let j = i + 1; j < n; j++) {
            if (s[i] === s[j]) {
                dp[i][j] = dp[i+1][j-1] + 2;
            } else {
                dp[i][j] = Math.max(dp[i+1][j], dp[i][j-1]);
            }
        }
    }
    return dp[0][n-1];
}

// ============================================
// 6. EDIT DISTANCE & TRANSFORMATIONS
// ============================================

// Time: O(m * n), Space: O(m * n)
function minDistance(word1, word2) {
    const m = word1.length, n = word2.length;
    const dp = Array(m + 1).fill(0).map(() => Array(n + 1).fill(0));
    
    for (let i = 0; i <= m; i++) dp[i][0] = i;
    for (let j = 0; j <= n; j++) dp[0][j] = j;
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (word1[i-1] === word2[j-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else {
                dp[i][j] = 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
            }
        }
    }
    return dp[m][n];
}

// ============================================
// 7. PARENTHESES & BRACKETS
// ============================================

// Time: O(4^n / √n), Space: O(n)
function generateParenthesis(n) {
    const result = [];
    function backtrack(current, open, close) {
        if (current.length === 2 * n) {
            result.push(current);
            return;
        }
        if (open < n) backtrack(current + '(', open + 1, close);
        if (close < open) backtrack(current + ')', open, close + 1);
    }
    backtrack('', 0, 0);
    return result;
}

// ============================================
// 8. REGULAR EXPRESSION & WILDCARD
// ============================================

// Time: O(m * n), Space: O(m * n)
function isMatch(s, p) {
    const m = s.length, n = p.length;
    const dp = Array(m + 1).fill(false).map(() => Array(n + 1).fill(false));
    dp[0][0] = true;
    
    for (let j = 1; j <= n; j++) {
        if (p[j-1] === '*') dp[0][j] = dp[0][j-2];
    }
    
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            if (p[j-1] === '.' || p[j-1] === s[i-1]) {
                dp[i][j] = dp[i-1][j-1];
            } else if (p[j-1] === '*') {
                dp[i][j] = dp[i][j-2];
                if (p[j-2] === '.' || p[j-2] === s[i-1]) {
                    dp[i][j] = dp[i][j] || dp[i-1][j];
                }
            }
        }
    }
    return dp[m][n];
}

// ============================================
// 9. STRING MANIPULATION
// ============================================

// Time: O(n), Space: O(n)
function reverseWords(s) {
    return s.trim().split(/\s+/).reverse().join(' ');
}

// Time: O(n), Space: O(1)
function reverseVowels(s) {
    const vowels = new Set(['a', 'e', 'i', 'o', 'u', 'A', 'E', 'I', 'O', 'U']);
    const arr = s.split('');
    let left = 0, right = s.length - 1;
    
    while (left < right) {
        while (left < right && !vowels.has(arr[left])) left++;
        while (left < right && !vowels.has(arr[right])) right--;
        [arr[left], arr[right]] = [arr[right], arr[left]];
        left++;
        right--;
    }
    return arr.join('');
}

// Time: O(n), Space: O(1)
function compress(chars) {
    let write = 0, read = 0;
    
    while (read < chars.length) {
        const char = chars[read];
        let count = 0;
        
        while (read < chars.length && chars[read] === char) {
            read++;
            count++;
        }
        
        chars[write++] = char;
        if (count > 1) {
            for (let digit of count.toString()) {
                chars[write++] = digit;
            }
        }
    }
    return write;
}

// ============================================
// 10. TRIE-BASED PROBLEMS
// ============================================

class TrieNode {
    constructor() {
        this.children = {};
        this.isEndOfWord = false;
    }
}

class Trie {
    constructor() {
        this.root = new TrieNode();
    }
    
    insert(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) node.children[char] = new TrieNode();
            node = node.children[char];
        }
        node.isEndOfWord = true;
    }
    
    search(word) {
        let node = this.root;
        for (let char of word) {
            if (!node.children[char]) return false;
            node = node.children[char];
        }
        return node.isEndOfWord;
    }
    
    startsWith(prefix) {
        let node = this.root;
        for (let char of prefix) {
            if (!node.children[char]) return false;
            node = node.children[char];
        }
        return true;
    }
}

// Time: O(m * n * 4^L) where L is word length
function findWords(board, words) {
    const trie = new Trie();
    for (let word of words) trie.insert(word);
    
    const result = new Set();
    const m = board.length, n = board[0].length;
    
    function dfs(i, j, node, path) {
        if (i < 0 || i >= m || j < 0 || j >= n || !node.children[board[i][j]]) return;
        
        const char = board[i][j];
        node = node.children[char];
        path += char;
        
        if (node.isEndOfWord) result.add(path);
        
        board[i][j] = '#';
        dfs(i+1, j, node, path);
        dfs(i-1, j, node, path);
        dfs(i, j+1, node, path);
        dfs(i, j-1, node, path);
        board[i][j] = char;
    }
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            dfs(i, j, trie.root, '');
        }
    }
    return Array.from(result);
}

module.exports = {
    isPalindrome, validPalindrome, longestPalindrome, longestPalindromicSubstring, countSubstrings,
    isAnagram, isAnagramOptimal, groupAnagrams, findAnagrams,
    lengthOfLongestSubstring, lengthOfLongestSubstringKDistinct, minWindow,
    strStr, rabinKarp,
    isSubsequence, longestCommonSubsequence, longestPalindromeSubseq,
    minDistance, generateParenthesis, isMatch,
    reverseWords, reverseVowels, compress,
    Trie, findWords
};

