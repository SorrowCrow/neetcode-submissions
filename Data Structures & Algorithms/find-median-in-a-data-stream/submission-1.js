class MedianFinder {
    constructor() {
        this.minQueue = new MaxPriorityQueue();
        this.topQueue = new MinPriorityQueue();
    }

    /**
     *
     * @param {number} num
     * @return {void}
     */
    addNum(num) {
        if (this.minQueue.size() > this.topQueue.size()) {
            if (this.minQueue.front() > num) {
                this.topQueue.enqueue(this.minQueue.pop());
                this.minQueue.enqueue(num);
            } else {
                this.topQueue.enqueue(num);
            }
        } else {
            if (this.minQueue.size()&&this.topQueue.front() < num) {
                this.minQueue.enqueue(this.topQueue.pop());
                this.topQueue.enqueue(num);
            }else{
                this.minQueue.enqueue(num);
            }
        }
    }

    /**
     * @return {number}
     */
    findMedian() {
        if (this.minQueue.size()===this.topQueue.size()) {
            return (this.minQueue.front()+this.topQueue.front()) / 2;
        }
        return this.minQueue.front();
    }
}
