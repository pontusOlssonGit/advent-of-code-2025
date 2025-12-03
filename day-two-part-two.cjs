
const fs = require("fs");
const { log } = require("console");
const data = fs.readFileSync("advent-two.txt", "utf-8");
const lines = data.split(",")
let sum = 0;
lines.forEach((line) => {
    const [startingRange,endingRange] = line.split("-")
    hasRepeats(startingRange,endingRange)
});

function hasRepeats (startingRange, endingRange) {
    const startingRangeNumber = parseInt(startingRange);
    const endingRangeNumber = parseInt(endingRange);
    for(let i = startingRangeNumber; i <= endingRangeNumber ; i++){
        let string = i.toString();
            let subStrings = Math.floor(string.length / 2);
            for (let j = 0; j < subStrings; j++) {
                let subString = string.substring(0, j + 1);
                if(subString.repeat(string.length/(j+1)) === string){
                    log("found repeat:", subString, string)
                    sum += i;
                    break;
                }
            }

            // if substrings = 3 the total length is 6
            // substring 0 to 1
            // substring 0 to 2
            // substring 0 to 3

            // reapet each substring 0-1 6 times.    6/1 = 6 
            // 0-2 3 times 6/2 = 3
            // 0-3 2 times 6/3 = 2 

            // so we need to repeat substring n amount of times 
            // where n = total length / substring(first index, last index <---- divide by this
        
    }
}
log("sum:",sum)




