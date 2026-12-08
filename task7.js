let n = Number(prompt("Введіть число n"));

while (n > 0) {
    console.log(n % 10);
    n = Math.floor(n / 10);
}
