const tw = [3, 7, 9, 12, 15];
const th = Object.assign([...tw], { 8: 11, 5: 0, 7: 55, 6: 1 });

for (let i = 0; th.length > i; i++) {
  console.log(th[i] * 2);
};
console.log("**************");
th.map((value, index, arr) => {
    console.log(value * 3);
})