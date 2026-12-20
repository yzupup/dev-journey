
const policeing = [
    {id: 1 ,title:"0001",deptNmae:"0001",date:"2024-12-01"},
    {id: 2 ,title:"0002",deptNmae:"0002",date:"2025-12-02"},
    {id: 3 ,title:"0003",deptNmae:"0003",date:"2026-12-03"}
]
;


// 造一个包含 3 条政策的数组，每条有 id、title、date
// 取出所有 title   忘记用map了，看了笔记
const Titles = policeing.map( a => a.title)
console.log(Titles);
// 筛出 2024 年的
const Year = policeing.filter(b => b.date.slice(0,4) == "2024"); 
//忘记filter ，看了笔记 ，知道要用截取slice但是忘记是哪个，看了笔记
console.log(Year);
// 按日期倒序排
const Desc = [...policeing].sort((a, b)  => b.date.localeCompare(a.date));
//看了笔记  .sort((a, b)  => b.date.localeCompare(a.date))  不会
console.log(Desc);
// 给每条加一个 year 字段（"2024" 这种）
const newYear = policeing.map(d => ({...d,  year : "2024" }));
//忘记加map 
console.log(newYear);