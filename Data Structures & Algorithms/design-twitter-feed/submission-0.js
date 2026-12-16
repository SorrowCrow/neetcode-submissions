class Twitter {
    constructor() {
        this.time = 0;
        this.tweets = new Map(); // userId -> [[time, tweetId], ...] (oldest first)
        this.follows = new Map(); // userId -> Set of followeeIds
    }

    postTweet(userId, tweetId) {
        if (!this.tweets.has(userId)) this.tweets.set(userId, []);
        this.tweets.get(userId).push([this.time++, tweetId]);
    }

    getNewsFeed(userId) {
        const ids = new Set(this.follows.get(userId) ?? []);
        ids.add(userId);
        const candidates = [];
        for (const id of ids) {
            candidates.push(...(this.tweets.get(id) ?? []).slice(-10));
        }
        return candidates
            .sort((a, b) => b[0] - a[0])
            .slice(0, 10)
            .map(([, tweetId]) => tweetId);
    }

    follow(followerId, followeeId) {
        if (followerId === followeeId) return;
        if (!this.follows.has(followerId)) this.follows.set(followerId, new Set());
        this.follows.get(followerId).add(followeeId);
    }

    unfollow(followerId, followeeId) {
        this.follows.get(followerId)?.delete(followeeId);
    }
}
