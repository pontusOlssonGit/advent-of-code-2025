const fs = require('fs');
const { log } = require('console');
const data = fs.readFileSync('input-day-three.txt', 'utf-8');
const batteryPacks = data.trim().split('\n').map(line => line.split('').map(Number));

let joltageSum = 0;
batteryPacks.forEach(pack => {
    log(pack)
    let batteryOne = 0
    let batteryTwo = 0;
    let highestJoltage;
    for (let i = 0; i < pack.length-1; i++) {
        if(batteryOne < pack[i]) {
            batteryOne = pack[i];
            batteryTwo = 0;
            for(let j = i; j < pack.length; j++){
                if(batteryTwo < pack[j+1]){
                    batteryTwo = pack[j+1]
                }
            }
        } 
    }
    highestJoltage = parseInt(batteryOne.toString()+batteryTwo.toString())
    joltageSum+= highestJoltage;
});