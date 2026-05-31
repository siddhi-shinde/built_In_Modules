function addition(x,y){
    return x+y;
}

function substract(x,y){
    return x-y;
}

function multiply(x,y){
    return x*y;
}

function division(x,y){
    if(y==0){
        return 0;
    }
    return x/y;
}

function square(x){
    return x*x;
}


module.exports = {addition, substract, multiply, division, square}


