let a = Number(prompt("Введіть перше число"));
let b = Number(prompt("Введіть друге число"));
let c = Number(prompt("Введіть третє число"));
let d = Number(prompt("Введіть четверте число"));

if (a == b && a == c) {
    console.log(4);
} else if (a == b && a == d) {
    console.log(3);
} else if (a == c && a == d) {
    console.log(2);
} else {
    console.log(1);
}
