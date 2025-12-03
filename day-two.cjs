
const fs = require("fs");
const { log } = require("console");
const data = fs.readFileSync("advent-two.txt", "utf-8");
const lines = data.split(",")
let sum = 0;
lines.forEach((line) => {
    const [startingRange,endingRange] = line.split("-")
    if(startingRange.length > 0){
    hasRepeats(startingRange,endingRange)
    }
});

function hasRepeats (startingRange, endingRange) {
    const startingRangeNumber = parseInt(startingRange);
    const endingRangeNumber = parseInt(endingRange);
    for(let i = startingRangeNumber; i <= endingRangeNumber ; i++){
        let string = i.toString();
        let isEven = string.length % 2 === 0;
        if(isEven){
            if(string.substring(0,string.length/2) === string.substring((string.length/2) ,string.length)){
                sum += i
            }
        }
    }
}
log("sum:",sum)



