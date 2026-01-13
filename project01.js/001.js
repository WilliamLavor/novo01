
let a, b , c;

a = 2;
b = 5;
c = 3;

function baskara(a, b, c){
    let x1, x2;

    const DELTA = Math.pow(b,2) - 4*a*c;

    if (DELTA < 0) {
        console.log("Delta negativo, sem raízes reais.");
        return null;
    };

    x1 = (-b + Math.sqrt(DELTA))/(2*a);

    x2 = (-b - Math.sqrt(DELTA))/(2*a);


    return [x1, x2];
};

let arr = baskara(a, b, c);

console.log(arr);