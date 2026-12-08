let a = Number(prompt("Введіть ціле число"));

if (a == 0) {
    console.log("нульове число");
} else if (a > 0 && a % 2 == 0) {
    console.log("додатне парне число");
} else if (a > 0 && a % 2 != 0) {
    console.log("додатне непарне число");
} else if (a < 0 && a % 2 == 0) {
    console.log("від’ємне парне число");
} else {
    console.log("від’ємне непарне число");
}
