const policy = 
    {
    id: 1,
    title: "关于加快推进社会信用体系建设的实施意见",
    department: "市发展改革委",
    date: "2023-05-12",
    type: "政策"
    };

// policy.title
// policy["title"]
// const key = "title";
// console.log(policy);
// const {title,date}  = policy;
// console.log(title +" 发布于 " + date );
// const {title : policyTitle } = policy;
// console.log(policyTitle);
// const { author = "未知" } = policy;
// console.log(author);
// const copy = {...policy };
// console.log(copy);
// const capyTitel = {...policy,title:"新标题"};
// console.log(capyTitel);
// const a = {x:1,y:2};
// const b = {y:3,z:4};
// const merged = {...a,...b};
// console.log(merged);
// Object.keys(policy);
// console.log(Object.keys(policy));
// Object.values(policy);
// console.log(Object.values(policy));
// Object.entries(policy);
// console.log(Object.entries(policy));
// Object.entries(policy).forEach(
//     ([key,value]) => {
//         console.log(`${key}:${value}`);
//     }
// );
// const [first,second] = ["a","b"];
console.log("-------------------------------------------------------");

// 1. 打印一条政策的所有字段名                 （Object.keys）
Object.keys(policy);
console.log("1:", Object.keys(policy));
// 2. 用解构取出 title 和 date，打印
const {title,date} = policy;
console.log("2:",title + date);
// 3. 解构时把 title 重命名为 policyTitle，打印
const{title : policyTitle} = policy;
console.log("3:",policyTitle);
// 4. 解构时给 type 一个默认值 "未知"，然后用一条没有 type 的对象试试
const noType = {id:22,title:"2026"};
const {type = "未知"} = noType;
console.log("4:",type);
// 5. 复制一条政策并改标题，打印原对象和新对象，验证原数据没变
const copyTitles = {...policy,title:"2026"} ;
console.log("5:",policy);
console.log("5:",copyTitles);
// 6. 用展开合并两个对象，观察同名键谁赢
const a = {zhaoy:30,zjs:27};
const b = {zhaoy:29,zhaokx:21};
const reset = {...a,...b};
console.log("6:",reset);
// 7. 写一个函数，参数用解构：({ title, date }) => `${date} ${title}`
const sss = ({title,date}) => `${date} ${title}` ;
// sss(policy[0]);
console.log("7:",sss(policy));
// 8. 用可选链安全访问 policy.author.name，不报错，返回 undefined
console.log("8:",policy?.author?.name);
// 9. 用 Object.entries 遍历一条政策，打印 "字段名: 值"
Object.keys(policy);
Object.values(policy);
Object.entries(policy).forEach(([key,value]) => {
    console.log(`${key}: ${value}`);
})

// 10. 给每条政策加一个 year 字段（从 date 截取前 4 位）
policy.year = policy.date.slice(0,4);
console.log(policy);

const withYear = policy.map( p => ({...p,year: p.date.slice(0,4)}));
console.log(withYear)