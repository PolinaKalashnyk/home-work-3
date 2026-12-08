let arr = [];
let sum = 0;

while (true) {
    let a = prompt("Введіть число");

    if (a == "" || a == null || isNaN(a)) {
        break;
    }

    arr[arr.length] = Number(a);
}

for (let i = 0; i < arr.length; i++) {
    sum = sum + arr[i];
}

console.log(sum);
