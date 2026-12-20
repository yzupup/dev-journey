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

// // 1. 取出所有政策标题，得到一个字符串数组            （map）

// const titles = policies.map(a => a.title);
// console.log("1:",titles);

// // 2. 取出所有部门名称，去重                            （map + new Set）
// const deptName = [...new Set(policies.map(b => b.department))]
// console.log("2:",deptName)

// // 3. 筛出 2024 年发布的政策                            （filter）
// const dateTime = policies.filter( c => c.date >= "2024-01-01" && c.date <= "2024-12-31");
// console.log("3:",dateTime);

// // 4. 筛出「市发展改革委」发布的政策                     （filter）
// const dept = policies.filter(d => d.department === "市发展改革委")
// console.log("4:",dept);

// // 5. 找到 id 为 5 的那条政策                           （find）
// const ids = policies.find(e => e.id === 5)
// console.log("5:",ids);

// // 6. 统计一共有多少条政策                              （reduce）
// const count = policies.reduce((acc,f) => acc +1,0);
// console.log("6:","总条数：" , count);
  
// const policyCount = policies
//     .filter(f => f.type === "政策")
//     .reduce((acc, f) => acc + 1, 0);
// console.log("6:",policyCount);


// // 7. 统计 2024 年有多少条政策              （filter + length 也行，试试 reduce）
// const timeCount = policies
//     .filter(g => g.date >= "2024-01-01" && g.date < "2025-01-01")
//     .reduce((acc, g) => acc + 1 ,0);
    
// console.log("7:",timeCount);


// // 8. 按日期从新到旧排序，不要改动原数组                 （sort）
// const desc = [...policies].sort((a,b) => b.date.localeCompare(a.date));
// console.log("8:",desc);

 
// // 9. 把每条政策格式化成 "2024-03-15 市发展改革委：标题"  （map + 模板字符串）
// const types = policies.map(i => `${i.date}${i.department} ：${i.title} `);
// console.log("9:",types);

// // 10. 筛出 2024 年及以后的，按日期倒序，只取标题    （链式调用）

// const zc = policies
// .filter(j => j.date >= "2024-01-01")
// .sort((a,b) => b.date.localeCompare(a.date))
// .map(j => j.title);       
// console.log("10:",zc);


// 1. 打印一条政策的所有字段名                 （Object.keys）

// 2. 用解构取出 title 和 date，打印
// 3. 解构时把 title 重命名为 policyTitle，打印
// 4. 解构时给 type 一个默认值 "未知"，然后用一条没有 type 的对象试试
// 5. 复制一条政策并改标题，打印原对象和新对象，验证原数据没变
// 6. 用展开合并两个对象，观察同名键谁赢
// 7. 写一个函数，参数用解构：({ title, date }) => `${date} ${title}`
// 8. 用可选链安全访问 policy.author.name，不报错，返回 undefined
// 9. 用 Object.entries 遍历一条政策，打印 "字段名: 值"
// 10. 给每条政策加一个 year 字段（从 date 截取前 4 位）