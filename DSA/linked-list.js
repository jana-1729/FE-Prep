/**
 * ============================================
 * LINKED LIST - HARD & CORE DSA CONCEPTS
 * ============================================
 * All implementations include time & space complexity analysis
 */

// ============================================
// LINKED LIST NODE STRUCTURE
// ============================================

class ListNode {
    constructor(val = 0, next = null) {
        this.val = val;
        this.next = next;
    }
}

class DoublyListNode {
    constructor(val = 0, prev = null, next = null) {
        this.val = val;
        this.prev = prev;
        this.next = next;
    }
}

// ============================================
// 1. BASIC OPERATIONS
// ============================================

/**
 * Insert at Beginning
 * Time: O(1), Space: O(1)
 */
function insertAtHead(head, val) {
    return new ListNode(val, head);
}

/**
 * Insert at End
 * Time: O(n), Space: O(1)
 */
function insertAtTail(head, val) {
    const newNode = new ListNode(val);
    if (!head) return newNode;
    
    let curr = head;
    while (curr.next) curr = curr.next;
    curr.next = newNode;
    return head;
}

/**
 * Delete Node with Value
 * Time: O(n), Space: O(1)
 */
function deleteNode(head, val) {
    const dummy = new ListNode(0, head);
    let curr = dummy;
    
    while (curr.next) {
        if (curr.next.val === val) {
            curr.next = curr.next.next;
            break;
        }
        curr = curr.next;
    }
    return dummy.next;
}

/**
 * Delete Node Given Only Node Reference (not head)
 * Time: O(1), Space: O(1)
 */
function deleteNodeWithRef(node) {
    node.val = node.next.val;
    node.next = node.next.next;
}

// ============================================
// 2. REVERSE LINKED LIST
// ============================================

/**
 * Reverse Linked List - Iterative
 * Time: O(n), Space: O(1)
 */
function reverseList(head) {
    let prev = null, curr = head;
    
    while (curr) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    return prev;
}

/**
 * Reverse Linked List - Recursive
 * Time: O(n), Space: O(n) due to call stack
 */
function reverseListRecursive(head) {
    if (!head || !head.next) return head;
    
    const newHead = reverseListRecursive(head.next);
    head.next.next = head;
    head.next = null;
    return newHead;
}

/**
 * Reverse Linked List II (Between positions m and n)
 * Time: O(n), Space: O(1)
 */
function reverseBetween(head, left, right) {
    if (!head || left === right) return head;
    
    const dummy = new ListNode(0, head);
    let prev = dummy;
    
    // Move to node before left position
    for (let i = 1; i < left; i++) {
        prev = prev.next;
    }
    
    // Reverse the sublist
    let curr = prev.next;
    for (let i = 0; i < right - left; i++) {
        const next = curr.next;
        curr.next = next.next;
        next.next = prev.next;
        prev.next = next;
    }
    
    return dummy.next;
}

/**
 * Reverse Nodes in k-Group
 * Time: O(n), Space: O(1)
 */
function reverseKGroup(head, k) {
    // Check if we have k nodes
    let curr = head;
    for (let i = 0; i < k; i++) {
        if (!curr) return head;
        curr = curr.next;
    }
    
    // Reverse k nodes
    let prev = null;
    curr = head;
    for (let i = 0; i < k; i++) {
        const next = curr.next;
        curr.next = prev;
        prev = curr;
        curr = next;
    }
    
    // Recursively reverse rest
    head.next = reverseKGroup(curr, k);
    return prev;
}

// ============================================
// 3. TWO POINTER TECHNIQUE
// ============================================

/**
 * Middle of Linked List (Fast & Slow Pointers)
 * Time: O(n), Space: O(1)
 */
function middleNode(head) {
    let slow = head, fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    return slow;
}

/**
 * Nth Node from End
 * Time: O(n), Space: O(1)
 */
function nthFromEnd(head, n) {
    let fast = head, slow = head;
    
    // Move fast n steps ahead
    for (let i = 0; i < n; i++) {
        if (!fast) return null;
        fast = fast.next;
    }
    
    // Move both until fast reaches end
    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }
    return slow;
}

/**
 * Remove Nth Node From End
 * Time: O(n), Space: O(1)
 */
function removeNthFromEnd(head, n) {
    const dummy = new ListNode(0, head);
    let fast = dummy, slow = dummy;
    
    // Move fast n+1 steps ahead
    for (let i = 0; i <= n; i++) {
        fast = fast.next;
    }
    
    // Move both until fast reaches end
    while (fast) {
        slow = slow.next;
        fast = fast.next;
    }
    
    slow.next = slow.next.next;
    return dummy.next;
}

// ============================================
// 4. CYCLE DETECTION
// ============================================

/**
 * Detect Cycle - Floyd's Cycle Detection
 * Time: O(n), Space: O(1)
 */
function hasCycle(head) {
    let slow = head, fast = head;
    
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) return true;
    }
    return false;
}

/**
 * Find Cycle Start Node
 * Time: O(n), Space: O(1)
 */
function detectCycle(head) {
    let slow = head, fast = head;
    
    // Detect cycle
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) break;
    }
    
    if (!fast || !fast.next) return null;
    
    // Find start of cycle
    slow = head;
    while (slow !== fast) {
        slow = slow.next;
        fast = fast.next;
    }
    return slow;
}

/**
 * Find Cycle Length
 * Time: O(n), Space: O(1)
 */
function cycleLength(head) {
    let slow = head, fast = head;
    
    // Detect cycle
    while (fast && fast.next) {
        slow = slow.next;
        fast = fast.next.next;
        if (slow === fast) break;
    }
    
    if (!fast || !fast.next) return 0;
    
    // Count cycle length
    let length = 1;
    fast = slow.next;
    while (fast !== slow) {
        fast = fast.next;
        length++;
    }
    return length;
}

// ============================================
// 5. MERGE & INTERSECTION
// ============================================

/**
 * Merge Two Sorted Lists
 * Time: O(n + m), Space: O(1)
 */
function mergeTwoLists(l1, l2) {
    const dummy = new ListNode(0);
    let curr = dummy;
    
    while (l1 && l2) {
        if (l1.val <= l2.val) {
            curr.next = l1;
            l1 = l1.next;
        } else {
            curr.next = l2;
            l2 = l2.next;
        }
        curr = curr.next;
    }
    
    curr.next = l1 || l2;
    return dummy.next;
}

/**
 * Merge K Sorted Lists
 * Time: O(N log k) where N is total nodes, k is number of lists
 * Space: O(log k) for recursion
 */
function mergeKLists(lists) {
    if (lists.length === 0) return null;
    return mergeKListsHelper(lists, 0, lists.length - 1);
}

function mergeKListsHelper(lists, left, right) {
    if (left === right) return lists[left];
    if (left + 1 === right) return mergeTwoLists(lists[left], lists[right]);
    
    const mid = Math.floor((left + right) / 2);
    const leftList = mergeKListsHelper(lists, left, mid);
    const rightList = mergeKListsHelper(lists, mid + 1, right);
    return mergeTwoLists(leftList, rightList);
}

/**
 * Intersection of Two Linked Lists
 * Time: O(m + n), Space: O(1)
 */
function getIntersectionNode(headA, headB) {
    let pA = headA, pB = headB;
    
    while (pA !== pB) {
        pA = pA ? pA.next : headB;
        pB = pB ? pB.next : headA;
    }
    return pA;
}

// ============================================
// 6. SORTING
// ============================================

/**
 * Sort Linked List (Merge Sort)
 * Time: O(n log n), Space: O(log n)
 */
function sortList(head) {
    if (!head || !head.next) return head;
    
    // Find middle
    let slow = head, fast = head, prev = null;
    while (fast && fast.next) {
        prev = slow;
        slow = slow.next;
        fast = fast.next.next;
    }
    prev.next = null;
    
    // Recursively sort both halves
    const left = sortList(head);
    const right = sortList(slow);
    
    return mergeTwoLists(left, right);
}

/**
 * Sort List by Absolute Values (Dutch National Flag variant)
 * Time: O(n), Space: O(1)
 */
function sortByAbsoluteValue(head) {
    const dummy = new ListNode(0);
    let curr = head, tail = dummy;
    
    while (curr) {
        const next = curr.next;
        if (curr.val < 0) {
            curr.next = dummy.next;
            dummy.next = curr;
        } else {
            tail.next = curr;
            tail = curr;
            tail.next = null;
        }
        curr = next;
    }
    
    return dummy.next;
}

// ============================================
// 7. PALINDROME
// ============================================

/**
 * Check if Linked List is Palindrome
 * Time: O(n), Space: O(1)
 */
function isPalindrome(head) {
    if (!head || !head.next) return true;
    
    // Find middle
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    let secondHalf = reverseList(slow.next);
    slow.next = null;
    
    // Compare
    let p1 = head, p2 = secondHalf;
    let result = true;
    while (p2) {
        if (p1.val !== p2.val) {
            result = false;
            break;
        }
        p1 = p1.next;
        p2 = p2.next;
    }
    
    // Restore list (optional)
    slow.next = reverseList(secondHalf);
    
    return result;
}

// ============================================
// 8. REORDER & REARRANGE
// ============================================

/**
 * Reorder List (L0 → Ln → L1 → Ln-1 → L2 → Ln-2 → ...)
 * Time: O(n), Space: O(1)
 */
function reorderList(head) {
    if (!head || !head.next) return;
    
    // Find middle
    let slow = head, fast = head;
    while (fast.next && fast.next.next) {
        slow = slow.next;
        fast = fast.next.next;
    }
    
    // Reverse second half
    let secondHalf = reverseList(slow.next);
    slow.next = null;
    
    // Merge alternately
    let first = head, second = secondHalf;
    while (second) {
        const tmp1 = first.next;
        const tmp2 = second.next;
        first.next = second;
        second.next = tmp1;
        first = tmp1;
        second = tmp2;
    }
}

/**
 * Partition List (All nodes < x before nodes >= x)
 * Time: O(n), Space: O(1)
 */
function partition(head, x) {
    const beforeHead = new ListNode(0);
    const afterHead = new ListNode(0);
    let before = beforeHead, after = afterHead;
    
    while (head) {
        if (head.val < x) {
            before.next = head;
            before = before.next;
        } else {
            after.next = head;
            after = after.next;
        }
        head = head.next;
    }
    
    after.next = null;
    before.next = afterHead.next;
    return beforeHead.next;
}

/**
 * Odd Even Linked List (Group odd indices together, then even)
 * Time: O(n), Space: O(1)
 */
function oddEvenList(head) {
    if (!head || !head.next) return head;
    
    let odd = head, even = head.next, evenHead = even;
    
    while (even && even.next) {
        odd.next = even.next;
        odd = odd.next;
        even.next = odd.next;
        even = even.next;
    }
    
    odd.next = evenHead;
    return head;
}

// ============================================
// 9. ROTATION & SWAPPING
// ============================================

/**
 * Rotate List Right by k Places
 * Time: O(n), Space: O(1)
 */
function rotateRight(head, k) {
    if (!head || !head.next || k === 0) return head;
    
    // Find length and make circular
    let length = 1, tail = head;
    while (tail.next) {
        tail = tail.next;
        length++;
    }
    tail.next = head;
    
    // Find new head
    k = k % length;
    let stepsToNewHead = length - k;
    let newTail = head;
    for (let i = 1; i < stepsToNewHead; i++) {
        newTail = newTail.next;
    }
    
    const newHead = newTail.next;
    newTail.next = null;
    return newHead;
}

/**
 * Swap Nodes in Pairs
 * Time: O(n), Space: O(1)
 */
function swapPairs(head) {
    const dummy = new ListNode(0, head);
    let prev = dummy;
    
    while (prev.next && prev.next.next) {
        const first = prev.next;
        const second = prev.next.next;
        
        // Swap
        first.next = second.next;
        second.next = first;
        prev.next = second;
        
        prev = first;
    }
    
    return dummy.next;
}

/**
 * Swap Nodes by Value (not just values, actual nodes)
 * Time: O(n), Space: O(1)
 */
function swapNodes(head, x, y) {
    if (x === y) return head;
    
    const dummy = new ListNode(0, head);
    let prevX = dummy, prevY = dummy;
    
    // Find nodes
    while (prevX.next && prevX.next.val !== x) prevX = prevX.next;
    while (prevY.next && prevY.next.val !== y) prevY = prevY.next;
    
    if (!prevX.next || !prevY.next) return head;
    
    const nodeX = prevX.next, nodeY = prevY.next;
    
    // Swap
    prevX.next = nodeY;
    prevY.next = nodeX;
    const temp = nodeX.next;
    nodeX.next = nodeY.next;
    nodeY.next = temp;
    
    return dummy.next;
}

// ============================================
// 10. ADVANCED PROBLEMS
// ============================================

/**
 * Add Two Numbers (Reversed)
 * Time: O(max(m, n)), Space: O(max(m, n))
 */
function addTwoNumbers(l1, l2) {
    const dummy = new ListNode(0);
    let curr = dummy, carry = 0;
    
    while (l1 || l2 || carry) {
        const sum = (l1?.val || 0) + (l2?.val || 0) + carry;
        carry = Math.floor(sum / 10);
        curr.next = new ListNode(sum % 10);
        curr = curr.next;
        l1 = l1?.next;
        l2 = l2?.next;
    }
    
    return dummy.next;
}

/**
 * Add Two Numbers II (Not Reversed)
 * Time: O(m + n), Space: O(m + n)
 */
function addTwoNumbersII(l1, l2) {
    const stack1 = [], stack2 = [];
    
    while (l1) { stack1.push(l1.val); l1 = l1.next; }
    while (l2) { stack2.push(l2.val); l2 = l2.next; }
    
    let carry = 0, head = null;
    while (stack1.length || stack2.length || carry) {
        const sum = (stack1.pop() || 0) + (stack2.pop() || 0) + carry;
        carry = Math.floor(sum / 10);
        const newNode = new ListNode(sum % 10);
        newNode.next = head;
        head = newNode;
    }
    
    return head;
}

/**
 * Copy List with Random Pointer
 * Time: O(n), Space: O(1)
 */
function copyRandomList(head) {
    if (!head) return null;
    
    // Create interleaved list: original -> copy -> original -> copy
    let curr = head;
    while (curr) {
        const copy = new ListNode(curr.val);
        copy.next = curr.next;
        curr.next = copy;
        curr = copy.next;
    }
    
    // Set random pointers
    curr = head;
    while (curr) {
        if (curr.random) {
            curr.next.random = curr.random.next;
        }
        curr = curr.next.next;
    }
    
    // Separate lists
    const dummy = new ListNode(0);
    let copyCurr = dummy;
    curr = head;
    while (curr) {
        const copy = curr.next;
        curr.next = copy.next;
        copyCurr.next = copy;
        copyCurr = copy;
        curr = curr.next;
    }
    
    return dummy.next;
}

/**
 * Flatten Multilevel Doubly Linked List
 * Time: O(n), Space: O(n) due to stack
 */
function flatten(head) {
    if (!head) return null;
    
    const stack = [];
    let curr = head;
    
    while (curr) {
        if (curr.child) {
            if (curr.next) stack.push(curr.next);
            curr.next = curr.child;
            curr.child.prev = curr;
            curr.child = null;
        } else if (!curr.next && stack.length) {
            const next = stack.pop();
            curr.next = next;
            next.prev = curr;
        }
        curr = curr.next;
    }
    
    return head;
}

/**
 * LRU Cache using Doubly Linked List
 * Time: O(1) for get and put, Space: O(capacity)
 */
class LRUCache {
    constructor(capacity) {
        this.capacity = capacity;
        this.cache = new Map();
        this.head = new DoublyListNode();
        this.tail = new DoublyListNode();
        this.head.next = this.tail;
        this.tail.prev = this.head;
    }
    
    get(key) {
        if (!this.cache.has(key)) return -1;
        const node = this.cache.get(key);
        this.moveToHead(node);
        return node.val;
    }
    
    put(key, value) {
        if (this.cache.has(key)) {
            const node = this.cache.get(key);
            node.val = value;
            this.moveToHead(node);
        } else {
            const node = new DoublyListNode(value);
            node.key = key;
            this.cache.set(key, node);
            this.addToHead(node);
            
            if (this.cache.size > this.capacity) {
                const removed = this.removeTail();
                this.cache.delete(removed.key);
            }
        }
    }
    
    addToHead(node) {
        node.prev = this.head;
        node.next = this.head.next;
        this.head.next.prev = node;
        this.head.next = node;
    }
    
    removeNode(node) {
        node.prev.next = node.next;
        node.next.prev = node.prev;
    }
    
    moveToHead(node) {
        this.removeNode(node);
        this.addToHead(node);
    }
    
    removeTail() {
        const node = this.tail.prev;
        this.removeNode(node);
        return node;
    }
}

// ============================================
// 11. UTILITY FUNCTIONS
// ============================================

/**
 * Create Linked List from Array
 * Time: O(n), Space: O(n)
 */
function createLinkedList(arr) {
    if (!arr.length) return null;
    const head = new ListNode(arr[0]);
    let curr = head;
    for (let i = 1; i < arr.length; i++) {
        curr.next = new ListNode(arr[i]);
        curr = curr.next;
    }
    return head;
}

/**
 * Convert Linked List to Array
 * Time: O(n), Space: O(n)
 */
function linkedListToArray(head) {
    const result = [];
    while (head) {
        result.push(head.val);
        head = head.next;
    }
    return result;
}

/**
 * Print Linked List
 * Time: O(n), Space: O(1)
 */
function printList(head) {
    const values = [];
    while (head) {
        values.push(head.val);
        head = head.next;
    }
    console.log(values.join(' -> '));
}

// ============================================
// EXPORTS
// ============================================
module.exports = {
    ListNode, DoublyListNode,
    insertAtHead, insertAtTail, deleteNode, deleteNodeWithRef,
    reverseList, reverseListRecursive, reverseBetween, reverseKGroup,
    middleNode, nthFromEnd, removeNthFromEnd,
    hasCycle, detectCycle, cycleLength,
    mergeTwoLists, mergeKLists, getIntersectionNode,
    sortList, sortByAbsoluteValue,
    isPalindrome,
    reorderList, partition, oddEvenList,
    rotateRight, swapPairs, swapNodes,
    addTwoNumbers, addTwoNumbersII, copyRandomList, flatten,
    LRUCache,
    createLinkedList, linkedListToArray, printList
};

