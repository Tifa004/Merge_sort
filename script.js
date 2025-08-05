function merge_sort(arr){
    if (arr.length ===1 || arr.length ===0) return sorted_arr.concat(arr);

    let sorted_arr=[];
    let x=merge_sort(arr.slice(0,~~(arr.length/2)));
    let y=merge_sort(arr.slice(-~~(arr.length/2),arr.length));

    // console.log(x,y);
    for (let i=0; y.length>0 && x.length >0 ;i++){
        if(x[0]<y[0]) {
            sorted_arr.push(x.shift());
        } 
        else{
            sorted_arr.push(y.shift());
        }
    }
    return sorted_arr.concat(x, y);
}

let arry=[6,3,4,1,5,2,7,0];
let z=merge_sort(arry);

console.log(z)