function makeCounter() {
    let count = 0;

    function inner() {
        count+=2;
        console.log(count);
    }

    return inner;
}


const counter = makeCounter();

counter(); // 1
counter(); // 2
counter(); // 3


function makeOnceGreeter(){
    let count = 0;
    let greeting = 'Hello';
    function inner() {
        if (count === 0) {
            console.log(greeting);
            count+=1;
        }else{
            console.log('Already greeted');
        }

    }
    return inner;
}


const greet = makeOnceGreeter();
greet(); // Hello!
greet(); // Already greeted
greet(); // Already greeted


//3

function makeMultiplier(x){

    function inner(multiplier) {
        multiplier*=x;
        console.log(multiplier);
    }
    return inner;
}

const double = makeMultiplier(2);
double(5); // 10

const triple = makeMultiplier(3);
triple(5); // 15


//4
function saveWord(word){

    function inner() {
        console.log(word);
    } return inner;
}

const remember = saveWord("banana");
remember(); // banana
remember(); // banana

//5
function makeCallCounter(){
    let count = 0;
    function inner() {
        count+=1;
        console.log(`Call #${count}`);
    }
    return inner;
}


const countCall = makeCallCounter();
countCall(); // Call #1
countCall(); // Call #2
countCall(); // Call #3


// 6
console.log(' ------------- ');
function makeBank(){
    let kosh= 0;
    function inner(arg) {

        kosh += arg;
        console.log(kosh);
    }return inner;
}
const bank = makeBank();
bank(5);   // 5
bank(10);  // 15
bank(3);   // 18

//7
function makeLimited(n){
    let count = 0;
    function inner() {

        if( count<n){

            console.log('run');
            count+=1;

        }

    else{
        console.log('no more runs');
    }

    } return inner;

}


const f = makeLimited(2);

f(); // "run"
f(); // "run"
f(); // "no more runs"

function makeIdGenerator(user) {
    let count = 0;
    function inner() {
        count+=1;
        console.log(`user_${count}`);
    } return inner;

}

//8
const gen = makeIdGenerator("user");
console.log(gen()); // "user_1"
console.log(gen()); // "user_2"
console.log(gen()); // "user_3"

//9


// function cacheFn(fn){
//     function double(x) {
//         return x*2;
//     function inner() {
//         let result = ;
//         console.log(result);
//     }
//
// }}
//
//
// const cachedDouble = cacheFn(double);
//
// console.log(cachedDouble(5)); // вычисляет → 10
// console.log(cachedDouble(5)); // берёт из кеша → 10
// console.log(cachedDouble(10)); // вычисляет → 20
// console.log(cachedDouble(10)); // кеш → 20


//10
function makeWordCollector(){
    const arr = [];
    function inner(arg) {
        if(arg){
            arr.push(arg);
        }else{
            console.log(arr);
        }
    } return inner;

}

const collect = makeWordCollector();

collect("apple");
collect("banana");
collect("cat");

console.log(collect()); // ["apple", "banana", "cat"]

