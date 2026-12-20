const dirtyPolicies = [
    // ① 完全正常
    { id: 1, creditCode: "91620200MA7K8L2X3Y", title: "关于加快推进社会信用体系建设的实施意见", department: "市发展改革委", date: "2023-05-12" },

    // ② 代码只有 17 位
    { id: 2, creditCode: "91620200MA7K8L2X3", title: "嘉峪关市信用信息共享平台管理办法", department: "市发展改革委", date: "2023-09-01" },

    // ③ 代码里有字母 O（非法字符）
    { id: 3, creditCode: "91620200MA7K8O2X3Y", title: "关于开展诚信经营示范店创建活动的通知", department: "市市场监管局", date: "2024-02-20" },

    // ④ 日期格式不对（用了斜杠）
    { id: 4, creditCode: "91620200MA7K8L2X4Z", title: "2024年社会信用体系建设工作要点", department: "市发展改革委", date: "2024/03/15" },

    // ⑤ 标题是空的
    { id: 5, creditCode: "91620200MA7K8L2X5A", title: "", department: "市中级人民法院", date: "2024-04-08" },

    // ⑥ 部门是空的
    { id: 6, creditCode: "91620200MA7K8L2X6B", title: "关于优化信用修复流程的通知", department: "", date: "2024-07-22" },

    // ⑦ 正常
    { id: 7, creditCode: "91620200MA7K8L2X7C", title: "嘉峪关市信易贷平台运行情况通报", department: "市发展改革委", date: "2024-11-05" },

    { id: 8, creditCode: "91620200MA7K8L2X8D", title: "关于进一步加强全市社会信用体系建设推动高质量发展的若干政策措施的通知", department: "市政府办公室", date: "2025-08-01" }
];