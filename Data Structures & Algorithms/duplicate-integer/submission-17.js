class Solution {
    /**
     * @param {number[]} nums
     * @return {boolean}
     */
    hasDuplicate(nums) {
        let count=new Set();
        for(let i of nums)
        {
            if(count.has(i))
            return true
            else
            count.add(i)
        }
        return false;

}
}
