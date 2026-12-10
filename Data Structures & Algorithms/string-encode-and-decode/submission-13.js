class Solution {
    /**
     * @param {string[]} strs
     * @returns {string}
     */
    // encode(strs) {
    //   let code="";
    //   for(let str of strs)
    //   {
    //     code+=str.length+"#"+str;
    //   }
    //   return code;
    // }

    /**
     * @param {string} str
     * @returns {string[]}
     */
    // decode(str) {
    // //    "4#neet4#code4#love"
    // let result=[], temp=str;
    // while(temp.length)
    // {
    //     let hindex=temp.indexOf("#");
    //     let strLength=Number(temp.slice(0,hindex));
    //     let elem=temp.slice(hindex+1,hindex+1+strLength);
    //     result.push(elem);
    //     temp=temp.slice(strLength+1+hindex);
    // }
    // return result
    // }

    encode(strs)
    {
       let encode="";
       for(let str of strs)
       {
        encode+=str.length+"#"+str;
       }
       return encode;
    }
    decode(strs)
    {
        let result=[];
        let i=0;
        while(i<strs.length)
        {
            let j=i;

            while(strs[j]!=="#")
            j++

            let length=Number(strs.slice(i,j));

            let start=j+1;
            let end=start+length;

            result.push(strs.slice(start,end));

            i=end;
        }

        return result;
    }
}
