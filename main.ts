let age: number = 50;
let name: string = 'Max';
let toggle: boolean  = true;
let empty: null = null;
let notInitialize: undefined = undefined;
let callback = (a:number): number => { return 100 + a };


let anything: any = -20;
anything = 'Text';
anything = {};

let some:unknown;
some = 'Text';

let str: string;
if(typeof some === 'string'){
    str = some
}

interface arr {
    
}

let person: [string, number] = ['Max', 21];

enum load {
    LOADING = 'loading', 
    READY = 'ready'
}

let status: load = load.LOADING
console.log(status)
status = load.READY
console.log(status)



let full: string | number = 'Nazar'
full = 10

let get: 'enable' | 'disable' 
get = 'enable'



function showMessage(message: string): void {
 console.log(message);
}

function calc(num1: number, num2: number): number {
 return num1 + num2;
}

function customError(): never {
 throw new Error('Error');
}


// 10) Створіть свій тип даних на основі наявних даних.

interface obg {
    title: string;
    likes: number;
    accounts: string[]; 
    status: string;
    details?: {
        createAt: Date, 
        updateAt: Date, 
    };
}

const page1: obg = {
 title: 'The awesome page',
 likes: 100,
 accounts: ['Max', 'Anton', 'Nikita'],
 status: 'open',
 details: {
   createAt: new Date('2021-01-01'),
   updateAt: new Date('2021-05-01'),
 }
}

const page2: obg = {
 title: 'Python or Js',
 likes: 5,
 accounts: ['Alex'],
 status: 'close',
}