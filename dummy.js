let marks =  [ 75,68,90,82];
function average(values){
    let sum = 0;
    for (let mark of values){
        sum += mark;
    }
    return sum/values.length;
}
console.log("average:", average(marks));

let players = [
    {name:"Bruno", goals:21},
    {name:"Rashford", goals:8},
    {name:"Amad",goals:15}
];
function topScorer(players){
    let topPlayer = players[0];
    for (let player of players){
        if (player.goals > topPlayer.goals){
            topPlayer = player;
        }
    }
    return topPlayer.name;
}
console.log("Top Scorer:", topScorer(players));
function lowestScorer(players){
    let lowPlayer = players[0];
    for (let player of players){
        if (player.goals < lowPlayer.goals){
            lowPlayer = player;
        }
    }
    return lowPlayer.name;
}
console.log("Lowest Scorer:", lowestScorer(players));
function addPlayer(players, name, goals){
    players.push({name:name, goals:goals});
}
addPlayer(players, "Sesko", 17);
console.log("Updated Players:", players);