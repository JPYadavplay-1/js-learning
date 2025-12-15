let str =''
for(let i = 1 ; i<=5;i++){

    for (let j = 1 ; j<=5;j++){
        str+='*'

        
    }
   str+= '\n'
    
}
//console.log(str)

let str1=''
for(let i =1 ; i<=5;i++){
    str1+= "*"
str1+= '\n'
   //str2+= '\n'

}
//console.log(str1)
//console.log(str2)


let str3 ='';
for(let i = 1 ; i<=5 ; i++){
    for (let j = 1; j<=5;j++){
        str3+=i,j
        str3+='\n'
    }
}
//console.log(str3)

let str4 = '';

for (let i = 1; i <= 5; i++) {

    for (let j = 1; j <= 5; j++) {
        str4 += `(${i},${j}) `;
    }

    str4 += '\n';  // newline AFTER the inner loop (after finishing row)
}

//console.log(str4);


function printMatrix(rows, cols) {
    for (let i = 1; i <= rows; i++) {
        let row = "";
        for (let j = 1; j <= cols; j++) {
            row += `${i},${j} `;
        }
        console.log(row);
    }
}

printMatrix(3, 4);


let str6 = '';

for (let i = 1; i <= 5; i++) {

    for (let j = 1; j <= i; j++) {
        str6 += `*`;
    }

    str6 += '\n';  // newline AFTER the inner loop (after finishing row)
}

console.log(str6);


let str7 = '';

for (let i = 1; i <= 5; i++) {

    for (let j = 1; j >= i; j--) {
        str7 += '*';
    }

    str7 += '\n';  // newline AFTER the inner loop (after finishing row)
}

console.log(str7);

