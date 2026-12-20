// const fn = (a,b) => a + b ;    //  函数赋给变量
// const list = [fn];             //  函数放给数组
// someFunction(fn);              //  函数当参数传给别人

// 1.函数声明
// function add(a,b) {
//     return a + b;
// }

// // // 2. 函数表达式
// const add = function(a, b) {
//     return a + b;
// }

// sub(3, 1);    // ❌ 报错：Cannot access 'sub' before initialization

// const sub = function(a, b) {
//     return a - b;
// };

// 3. 箭头函数（现在最常用）
// const add = (a, b) => {
//     return a + b;
// };


// 1. 返回两数之和
// const add = (a,b) => (a + b);

// // 2. isAdult(age)：18 岁及以上返回 true
// const isAdult = age => age >= 18;

// // 3. greet(name)：返回 "你好，XX"，不传 name 返回 "你好，陌生人"
// // function isAdult(name = "陌生人") {
// //     return `你好,${name}`;
// // }
// const greet = (name = "陌生人") => `你好,${name}`;

// 4. max(a, b, c)：返回三个数里最大的（提示：Math.max）
// function max(a,b,c) {
//     return Math.max(a,b,c);
// // }
// const max = (a,b,c) => Math.max(a,b,c);
// // 5. sum(...nums)：返回所有参数之和
// // function sum(...nums) {
// //     let list = 0;
// //     for (const n of nums) {
// //         list = list + n;
// //     }
// //     return list;
// // }
// const sum = (...nums) => {
//     let total = 0;
//     for (const n of nums) {
//         total = total + n;
//     }
//     return total;
// }

// // 6. getPriceWithTax(price, rate = 0.13)：返回含税价，保留两位小数
// const getPriceWithTax = (price, rate = 0.13) => 
//     Number((price * (1 + rate)).toFixed(2));

// // 7. repeat(str, times)：返回重复 times 次的字符串（提示：str.repeat）
// const repeat = (str, times) => str.repeat(times);

// // 8. isEven(n)：返回是否偶数
// const isEven = n => n % 2 === 0;
// // 9. celsiusToFahrenheit(c)：摄氏转华氏，公式 c * 9 / 5 + 32
// const celsiusToFahrenheit = c => c * 9 / 5 + 32;

// 10. getInitials(fullName)：返回姓名首字母
//     "张三" → "张"，"John Smith" → "JS"
// const getInitials = fullName => {
//     const parts = fullName.split("");
//     if (parts.length === 1) {
//         return parts[0][0];

//     }
//     return parts[0][0] + parts[parts.length -  1][0];
// }

const getInitials = fullName => {
    const parts = fullName.split("");
    console.log("parts=" , parts);
    console.log("parts.length=",parts.length);
    console.log(parts[0]);
    console.log(parts[0]);
}