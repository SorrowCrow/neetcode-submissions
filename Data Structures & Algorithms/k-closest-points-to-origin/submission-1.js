class Solution {
    /**
     * @param {number[][]} points
     * @param {number} k
     * @return {number[][]}
     */
    kClosest(points, k) {
        let map = [];
        points.forEach((p, i) => {
            const dist = Math.sqrt(Math.pow(Math.abs(p[0]),2) + Math.pow(Math.abs(p[1]),2));
            map.push([i,dist]);
        });
        return map.sort((a,b)=>a[1]-b[1]).slice(0,k).map(m=>points[m[0]]);
    }
}
