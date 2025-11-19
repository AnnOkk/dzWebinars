
// function make(){ let i=0; return ()=>++i };
// const inc=make();
// console.log(inc(), inc());
// function outer(){
//     let counter = 0;
//     return function inner(){
//         counter++;
//         console.log(counter);
//     };
// }
// const fn = outer();// fn = inner
// fn();
// fn();
// fn();
// fn();
// fn();
// function createUser(name){
//     let balance = 0;
//     return {
//         getName: () => name,
//         getBalance: (name) => balance,
//         deposit: (amount) => balance += amount
//     };
// }
// const user = createUser("Alice");
// console.log(user.getBalance());
// user.deposit(100);
// console.log(user.getBalance());
// user.deposit(200);
// console.log(user.getBalance());
//
// const user1 = createUser("Java 62");
// console.log(user1.getBalance());

//TODO 1 в createUser добавить поле pass, которое бы создавалось одновременно с user
// function createUser(name,passs){
//     let balance = 0;
//     return {
//         pass: passs,
//         getName: () => name,
//         getBalance: (name) => balance,
//         deposit: (amount) => balance += amount
//     };
// }
// const user = createUser("Alice",1234);
// console.log(user.getBalance());
// user.deposit(100);
// console.log(user.getBalance());
// user.deposit(200);
// console.log(user.getBalance());
//
// const user1 = createUser("Java 62",5555);
// console.log(user1.getBalance());

//TODO 2 - выдавать баланс только в случае указания правильного пароля
function createUser(name,passs){
    let balance = 0;
    const pass = passs;
    return {

        getName: () => name,
        getBalance: () =>{
            const input = +prompt(`Enter a password for ${name}`);
            if(input === pass){return balance}
            else{
                console.log('wrong pw');
            return null;}

        } ,
        deposit: (amount) => balance += amount
    };
}
const user = createUser("Alice",1234);
console.log(user.getBalance());
user.deposit(100);
console.log(user.getBalance());
user.deposit(200);
console.log(user.getBalance());

const user1 = createUser("Java 62",5555);
console.log(user1.getBalance());




console.log('========3=======')
//TODO 3 - создать  makeMultiplier который бы мультиплицировал числа


function makeMultiplier(num) {

    function inner(num2) {
        return num*num2;

    }
    return inner;

}
const double = makeMultiplier(2);
const triple = makeMultiplier(3);
console.log(double(10)); // 20
console.log(triple(10)); // 30

console.log('=======4=======');

//TODO 4 - создать одноразовую функцию once(fn), которая бы выполнялась один раз

function once(fn){
    let count = 0;
    function fn2(){
        if(count === 0){
            fn();
            count++;
        }else console.log('(ничего)')
    }
    return fn2;

}
const init = once(() => console.log("Инициализация выполнена"));

init(); // Инициализация выполнена
init(); // (ничего)
init(); // (ничего)

console.log('=====5=====')

//TODO 5 - создать функцию sayHello которая бы запоминала часть фразы
const hi = sayHello("Привет");
const hello = sayHello("Здравствуйте");

function sayHello(word){

    function inner(name){
        console.log(`${word}, ${name}`);
    }
    return inner;

}


hi("Матвей");        // Привет, Матвей!
hello("студенты");   // Здравствуйте, студенты!




// function createUser(name,password){
//     let balance = 0;
//     let passWord = 1234; //
//     if(password!==passWord){
//         console.log('Wrong password!')
//         return null;
//     }else{
//         return {
//
//             getName: () => name,
//             getBalance: (pw) => {
//                 if(pw === password) {
//                 return balance;
//             }else {
//                     console.log('Wrong password!');
//                     return null;
//                 }
//                 },
//
//
//             deposit: (amount,pw) => {
//                 if(pw === passWord){
//                     balance += amount
//                     console.log(`Balance = ${balance}, deposited ${amount}`)
//                 }
//                 else{
//                     console.log('Wrong password!');
//                     return null;
//                 }
//             }
//
//         };
//
//     }
//
// }
// const user = createUser("Alice",+prompt('Enter your password'));
// if(user){
//     console.log(user.getBalance(+prompt('Enter your password')));
// user.deposit(100,+prompt('Enter your password'));
// console.log(user.getBalance(+prompt('Enter your password')));
// user.deposit(200,+prompt('Enter your password'));
// console.log(user.getBalance(+prompt('Enter your password')));}
//
// const user1 = createUser("Java 62",1111);
// console.log(user1.getBalance(+prompt('Enter  password for new user')));