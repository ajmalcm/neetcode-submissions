class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s, t) {
        if(s.length!==t.length)
        return false;

        // return s.split("").sort().join("")===t.split("").sort().join("")

        let count={};
        for(const i of s)
        {
            count[i]=(count[i]||0 )+1;
        }

        for(const j of t)
        {
            if(!count[j])
            return false;

            count[j]--;


        }

        return true;

    }
}
