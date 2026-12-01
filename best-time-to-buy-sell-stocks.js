// leetcode 121 --> easy

// Best Time to Buy and Sell Stocks

var maxProfit = function (prices) {
    let profit = 0;
    let i = 0;
    let j = 1;

    while (j < prices.length) {
        if (prices[i] > prices[j]) {
            i = j; j++;
        }
        else {
            if ((prices[j] - prices[i]) > profit) {
                profit = (prices[j] - prices[i]);
            }
            j++;
        }
    }
    return profit;
};


let arr = [7, 1, 5, 3, 6, 10];
console.log("best time to sell the stock, The max profit is: ", maxProfit(arr));