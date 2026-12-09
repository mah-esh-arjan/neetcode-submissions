class Solution {
    /**
     * @param {number[]} piles
     * @param {number} h
     * @return {number}
     */
    minEatingSpeed(piles, h) {


        let left = 1;
        let right = Math.max(...piles);
        let mid = 0;
        let totalHours = 0;
        while (left < right) {
            mid = Math.floor((left + right) / 2)

            totalHours = piles.reduce((acc, curr) => acc + Math.ceil(curr / mid), 0)

            if (totalHours <= h) {
                right = mid ;
            }
            else {
                left = mid + 1;
            }

        }
        return left;


    }
}
