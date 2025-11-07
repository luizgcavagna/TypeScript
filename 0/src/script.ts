let number1 = document.getElementById("number1") as HTMLInputElement;
let number2 = document.getElementById("number2") as HTMLInputElement;
let btn = document.getElementById("btn");
let res = document.getElementById("result") as HTMLDivElement;

const calcular = (n1: number, n2: number) => {
  return n1 + n2
}

btn?.addEventListener("click", () => {
  res.innerHTML = calcular(+number1.value, +number2.value).toString();
})