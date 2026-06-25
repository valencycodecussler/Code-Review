// let line ="";//start empty
// for(let i = 0;i < 7;i++){ //repeat 7 times
//     line += "#";//add 1 #
//     console.log(line); //print current line
// }

// let line = "";
// for(let i = 0; i <10; i++){
// line +="#";
// console.log(line);
// }
 let size = 7;
//  for (let row = 0; row< size; row++){
//     let line = "";//reset line for each row
//     for(let col = 0; col < size; col++){
//         line += "#";
//     }
//     console.log(line);
//  }

 for(let row = 0; row <size; row++){
    let line = "";
    for( let col= 0; col < size; col++){
        if (row ===0 || row === size -1 || col===0|| col === size -1){
            line +="#";
        } else{
            line += "";
        }
    }
    console.log(line);
 }