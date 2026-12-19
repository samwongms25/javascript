let i = {'first': 1, 'second': 2, 'third': 3};
function g(a){
    console.group("sam wong");
    console.log('first:', a.first);
    console.log('second:', a.second);
    console.log('third:', a.third);
    console.groupEnd();

}
document.addEventListener("DOMContentLoaded", () => {
    g(i);
});
