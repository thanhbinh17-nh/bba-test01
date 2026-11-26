let playerName = 'Mario';
let currentLives = 3;
const coints = [
    {level: 'level 1', coint: 25},
    {level: 'level 2', coint: 30},
    {level: 'level 3', coint: 40}
];
let sumCoints = 0;
for(let i = 0; i < coints.length; i++){
    sum = coints[i];
    sumCoints += sum.coint;
}
console.log(sumCoints);

console.log(sumCoints %3);