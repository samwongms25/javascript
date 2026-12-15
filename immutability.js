const tw = [3, 7, 9, 12, 15];
const th = Object.assign([...tw], { 8: 'six', 5: 'five', 7: 'seven' });
console.log(th); // [ 3, 7, 9, 12, 15, 'five', 'six' ]  
console.log(th[2] * th[4]); // 108