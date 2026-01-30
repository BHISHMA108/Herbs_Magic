function updatedReviewAdd(avg,total,newRevVal){

    const num = (avg*total)+newRevVal;
    const den = total+1;
    const ans = num/den;
    return (Math.round(ans * 10)/10);
    // return ans;
}
module.exports = updatedReviewAdd