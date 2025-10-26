/**
 * ============================================
 * QUEUE - HARD & CORE DSA CONCEPTS
 * ============================================
 */

// ============================================
// QUEUE IMPLEMENTATIONS
// ============================================

class Queue {
    constructor() {
        this.items = [];
    }
    
    enqueue(element) { this.items.push(element); }
    dequeue() { return this.items.shift(); }
    front() { return this.items[0]; }
    isEmpty() { return this.items.length === 0; }
    size() { return this.items.length; }
}

class CircularQueue {
    constructor(k) {
        this.queue = new Array(k);
        this.size = k;
        this.front = -1;
        this.rear = -1;
    }
    
    enQueue(value) {
        if (this.isFull()) return false;
        if (this.isEmpty()) this.front = 0;
        this.rear = (this.rear + 1) % this.size;
        this.queue[this.rear] = value;
        return true;
    }
    
    deQueue() {
        if (this.isEmpty()) return false;
        if (this.front === this.rear) {
            this.front = -1;
            this.rear = -1;
        } else {
            this.front = (this.front + 1) % this.size;
        }
        return true;
    }
    
    Front() { return this.isEmpty() ? -1 : this.queue[this.front]; }
    Rear() { return this.isEmpty() ? -1 : this.queue[this.rear]; }
    isEmpty() { return this.front === -1; }
    isFull() { return (this.rear + 1) % this.size === this.front; }
}

class Deque {
    constructor() {
        this.items = [];
    }
    
    addFront(element) { this.items.unshift(element); }
    addRear(element) { this.items.push(element); }
    removeFront() { return this.items.shift(); }
    removeRear() { return this.items.pop(); }
    peekFront() { return this.items[0]; }
    peekRear() { return this.items[this.items.length - 1]; }
    isEmpty() { return this.items.length === 0; }
    size() { return this.items.length; }
}

// Priority Queue using Min Heap - Time: O(log n) insert/delete, O(1) peek
class PriorityQueue {
    constructor(compareFn = (a, b) => a - b) {
        this.heap = [];
        this.compare = compareFn;
    }
    
    insert(val) {
        this.heap.push(val);
        this.bubbleUp(this.heap.length - 1);
    }
    
    extractMin() {
        if (this.isEmpty()) return null;
        const min = this.heap[0];
        const end = this.heap.pop();
        if (this.heap.length > 0) {
            this.heap[0] = end;
            this.bubbleDown(0);
        }
        return min;
    }
    
    peek() { return this.heap[0]; }
    isEmpty() { return this.heap.length === 0; }
    size() { return this.heap.length; }
    
    bubbleUp(idx) {
        while (idx > 0) {
            const parentIdx = Math.floor((idx - 1) / 2);
            if (this.compare(this.heap[idx], this.heap[parentIdx]) < 0) {
                [this.heap[idx], this.heap[parentIdx]] = [this.heap[parentIdx], this.heap[idx]];
                idx = parentIdx;
            } else break;
        }
    }
    
    bubbleDown(idx) {
        while (true) {
            let smallest = idx;
            const left = 2 * idx + 1, right = 2 * idx + 2;
            if (left < this.heap.length && this.compare(this.heap[left], this.heap[smallest]) < 0) smallest = left;
            if (right < this.heap.length && this.compare(this.heap[right], this.heap[smallest]) < 0) smallest = right;
            if (smallest !== idx) {
                [this.heap[idx], this.heap[smallest]] = [this.heap[smallest], this.heap[idx]];
                idx = smallest;
            } else break;
        }
    }
}

// ============================================
// SLIDING WINDOW MAXIMUM
// ============================================

// Time: O(n), Space: O(k)
function maxSlidingWindow(nums, k) {
    const deque = [], result = [];
    
    for (let i = 0; i < nums.length; i++) {
        while (deque.length && deque[0] < i - k + 1) deque.shift();
        while (deque.length && nums[deque[deque.length - 1]] < nums[i]) deque.pop();
        deque.push(i);
        if (i >= k - 1) result.push(nums[deque[0]]);
    }
    return result;
}

// ============================================
// QUEUE RECONSTRUCTION
// ============================================

// Time: O(n²), Space: O(n)
function reconstructQueue(people) {
    people.sort((a, b) => a[0] === b[0] ? a[1] - b[1] : b[0] - a[0]);
    const result = [];
    for (let person of people) {
        result.splice(person[1], 0, person);
    }
    return result;
}

// ============================================
// NUMBER OF RECENT CALLS
// ============================================

class RecentCounter {
    constructor() {
        this.queue = [];
    }
    
    ping(t) {
        this.queue.push(t);
        while (this.queue[0] < t - 3000) {
            this.queue.shift();
        }
        return this.queue.length;
    }
}

// ============================================
// MOVING AVERAGE
// ============================================

class MovingAverage {
    constructor(size) {
        this.size = size;
        this.queue = [];
        this.sum = 0;
    }
    
    next(val) {
        this.queue.push(val);
        this.sum += val;
        if (this.queue.length > this.size) {
            this.sum -= this.queue.shift();
        }
        return this.sum / this.queue.length;
    }
}

// ============================================
// FIRST UNIQUE CHARACTER IN STREAM
// ============================================

class FirstUnique {
    constructor(nums) {
        this.queue = [];
        this.count = new Map();
        for (let num of nums) this.add(num);
    }
    
    showFirstUnique() {
        while (this.queue.length && this.count.get(this.queue[0]) > 1) {
            this.queue.shift();
        }
        return this.queue.length ? this.queue[0] : -1;
    }
    
    add(value) {
        this.count.set(value, (this.count.get(value) || 0) + 1);
        if (this.count.get(value) === 1) this.queue.push(value);
    }
}

// ============================================
// TASK SCHEDULER
// ============================================

// Time: O(n), Space: O(1)
function leastInterval(tasks, n) {
    const freq = new Array(26).fill(0);
    for (let task of tasks) freq[task.charCodeAt(0) - 65]++;
    
    freq.sort((a, b) => b - a);
    const maxFreq = freq[0];
    let idleTime = (maxFreq - 1) * n;
    
    for (let i = 1; i < 26 && freq[i] > 0; i++) {
        idleTime -= Math.min(freq[i], maxFreq - 1);
    }
    
    return idleTime > 0 ? idleTime + tasks.length : tasks.length;
}

// ============================================
// ROTTEN ORANGES (BFS)
// ============================================

// Time: O(m*n), Space: O(m*n)
function orangesRotting(grid) {
    const queue = [], m = grid.length, n = grid[0].length;
    let fresh = 0, minutes = 0;
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (grid[i][j] === 2) queue.push([i, j]);
            else if (grid[i][j] === 1) fresh++;
        }
    }
    
    const dirs = [[0,1], [1,0], [0,-1], [-1,0]];
    while (queue.length && fresh > 0) {
        const size = queue.length;
        for (let i = 0; i < size; i++) {
            const [x, y] = queue.shift();
            for (let [dx, dy] of dirs) {
                const nx = x + dx, ny = y + dy;
                if (nx >= 0 && nx < m && ny >= 0 && ny < n && grid[nx][ny] === 1) {
                    grid[nx][ny] = 2;
                    queue.push([nx, ny]);
                    fresh--;
                }
            }
        }
        minutes++;
    }
    return fresh === 0 ? minutes : -1;
}

// ============================================
// SHORTEST PATH IN BINARY MATRIX
// ============================================

// Time: O(n²), Space: O(n²)
function shortestPathBinaryMatrix(grid) {
    const n = grid.length;
    if (grid[0][0] === 1 || grid[n-1][n-1] === 1) return -1;
    
    const queue = [[0, 0, 1]];
    grid[0][0] = 1;
    const dirs = [[0,1],[1,0],[0,-1],[-1,0],[1,1],[1,-1],[-1,1],[-1,-1]];
    
    while (queue.length) {
        const [x, y, dist] = queue.shift();
        if (x === n-1 && y === n-1) return dist;
        
        for (let [dx, dy] of dirs) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < n && ny >= 0 && ny < n && grid[nx][ny] === 0) {
                grid[nx][ny] = 1;
                queue.push([nx, ny, dist + 1]);
            }
        }
    }
    return -1;
}

// ============================================
// WALLS AND GATES (BFS from multiple sources)
// ============================================

// Time: O(m*n), Space: O(m*n)
function wallsAndGates(rooms) {
    const queue = [], m = rooms.length, n = rooms[0].length;
    
    for (let i = 0; i < m; i++) {
        for (let j = 0; j < n; j++) {
            if (rooms[i][j] === 0) queue.push([i, j]);
        }
    }
    
    const dirs = [[0,1], [1,0], [0,-1], [-1,0]];
    while (queue.length) {
        const [x, y] = queue.shift();
        for (let [dx, dy] of dirs) {
            const nx = x + dx, ny = y + dy;
            if (nx >= 0 && nx < m && ny >= 0 && ny < n && rooms[nx][ny] === 2147483647) {
                rooms[nx][ny] = rooms[x][y] + 1;
                queue.push([nx, ny]);
            }
        }
    }
}

// ============================================
// PERFECT SQUARES (BFS)
// ============================================

// Time: O(n * √n), Space: O(n)
function numSquares(n) {
    const queue = [[n, 0]];
    const visited = new Set([n]);
    
    while (queue.length) {
        const [num, steps] = queue.shift();
        if (num === 0) return steps;
        
        for (let i = 1; i * i <= num; i++) {
            const next = num - i * i;
            if (!visited.has(next)) {
                visited.add(next);
                queue.push([next, steps + 1]);
            }
        }
    }
    return -1;
}

// ============================================
// OPEN THE LOCK (BFS)
// ============================================

// Time: O(10000), Space: O(10000)
function openLock(deadends, target) {
    const dead = new Set(deadends);
    if (dead.has("0000")) return -1;
    
    const queue = [["0000", 0]];
    const visited = new Set(["0000"]);
    
    while (queue.length) {
        const [node, steps] = queue.shift();
        if (node === target) return steps;
        
        for (let i = 0; i < 4; i++) {
            for (let d of [-1, 1]) {
                const digit = (parseInt(node[i]) + d + 10) % 10;
                const next = node.substring(0, i) + digit + node.substring(i + 1);
                if (!visited.has(next) && !dead.has(next)) {
                    visited.add(next);
                    queue.push([next, steps + 1]);
                }
            }
        }
    }
    return -1;
}

module.exports = {
    Queue, CircularQueue, Deque, PriorityQueue,
    maxSlidingWindow, reconstructQueue,
    RecentCounter, MovingAverage, FirstUnique,
    leastInterval, orangesRotting, shortestPathBinaryMatrix,
    wallsAndGates, numSquares, openLock
};

