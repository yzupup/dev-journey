const policies = [
    { id: 1, title: "关于加快推进社会信用体系建设的实施意见", department: "市发展改革委", date: "2023-05-12", type: "政策" },
    { id: 2, title: "嘉峪关市信用信息共享平台管理办法", department: "市发展改革委", date: "2023-09-01", type: "政策" },
    { id: 3, title: "关于开展诚信经营示范店创建活动的通知", department: "市市场监管局", date: "2024-02-20", type: "通知" },
    { id: 4, title: "2024年社会信用体系建设工作要点", department: "市发展改革委", date: "2024-03-15", type: "政策" },
    { id: 5, title: "关于公布2024年第一批失信被执行人名单的公告", department: "市中级人民法院", date: "2024-04-08", type: "公告" },
    { id: 6, title: "关于优化信用修复流程的通知", department: "市市场监管局", date: "2024-07-22", type: "通知" },
    { id: 7, title: "嘉峪关市信易贷平台运行情况通报", department: "市发展改革委", date: "2024-11-05", type: "通知" },
    { id: 8, title: "关于加强政务诚信建设的实施方案", department: "市政府办公室", date: "2025-01-10", type: "政策" },
    { id: 9, title: "关于开展信用宣传月活动的通知", department: "市委宣传部", date: "2025-06-03", type: "通知" },
    { id: 10, title: "2025年上半年信用建设工作总结", department: "市发展改革委", date: "2025-07-18", type: "公告" }
];



// 第 1 关（最重要） ：打开 Console，5 分钟内写出「筛出 2024 年后的 + 按日期倒序 + 只取标题」
console.log("1:");
const newPolicy = policies
    .filter(p => p.date >= "2024-12-01")
    .sort((a,b) => b.date.localeCompare(a.date))  //sort记得 但是localeCompare不记得怎么拼了
    .map(p => p.title);       //map忘记用了
console.log(newPolicy);

// 第 2 关：口述 let / const / var 的区别（一句话说清 var 为什么不用）
// console.log("2:");
// // let 定义变量,const 定义常量  ,var 是老式的，现在不推荐使用 只记得这些了
// // 第 3 关：手写 const { title } = policy 和 { ...policy, title: "新" }，说清「一个拆一个装」
// console.log("3:");
// const {title}  = policy ;   //{}在前面，把title从policy里面拿出来
// const ccc =  {...policy, title : "新"};  // 把policies展开，新title放进policy


// // console.log(aa);
// // console.log(policy);

// // 第 4 关：今天这个页面能跑，提交
// console.log("4:");


// const withYear = policies.map( p => [...p] , year: p.date.slice(0, 4) );

// const sorted = policies.map.sort((a,b) => a.date > b.date ? 1: -1);


const test = [
    { date: "2023-01-01", name: "旧" },
    { date: "2025-01-01", name: "新" }
];

console.log("A:", [...test].sort((a, b) => a.date < b.date ? 1 : -1).map(x => x.name));
console.log("B:", [...test].sort((a, b) => a.date > b.date ? 1 : -1).map(x => x.name));