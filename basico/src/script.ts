/*

let array_string: string[] = ['L', 'u', 'i', 'z'];

let array_number: Array<number> = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9];

let array_any: any = ['L', 0];

let teste = ['x', 0, false, 0.1]



function firstLetterUpperCase(name: string): string {
  
  let firstLetter = name.charAt(0).toUpperCase();

  return `${firstLetter}${name.substring(1)}`;
}

let names = ['a', 'b', 'c', 33]

names.forEach((name) => {
  if(typeof name === 'string')
    console.log(name.toUpperCase());
});



const resumo = (user: {name: string, age?: number}) => {
  return `${user.name} idade ${user.age}`
}

let user = {
  name: 'Luiz',
  age: 31
}

console.log(resumo(user))

let idade: string | number = 90;

function teste(idade: string | number ) {
  if(typeof idade === 'string')
    console.log(idade.toUpperCase());
}

type NomeCompleto = string;

let nome: NomeCompleto = 'Luiz'

type Idade = string | number;

let i: Idade = 90

type User = {
  nome: string,
  idade: number
}

interface User2 {
  nome: string;
  idade: number;
}

function resumo2(usuario: User){}

resumo2({
  nome: 'Luiz',
  idade: 31
})

let ageField = document.getElementById('age') as HTMLInputElement;

ageField.value



function requisicao(url: string, method: 'GET' | 'POST'){}

type RequestDetails = {
  url: string,
  method: 'GET' | 'POST'
};

let req: RequestDetails = {
  url: 'https://google.com',
  method: 'GET'
};

requisicao(req.url, req.method);



type MathFunc = (n1: number, n2:number) => number;

const somar: MathFunc =  (n1, n2) => {
  return n1 + n2
}

function removerElemento(el: HTMLElement): void {
  el.remove();
}

const testeVoid = (el: HTMLElement): void => {}

type VoidFunction1 = () => void;

const teste: VoidFunction1 = () => {
  return true;
}

*/