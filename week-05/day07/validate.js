function validate(p){
    const errors = [];
    if(p.creditCode.length !== 18) {errors.push("信用代码不是18位");}
    if(/[IOSVZ]/.test(p.creditCode)) {errors.push("信用代码含非法字符");}
    if(!/^\d{4}-\d{2}-\d{2}$/.test(p.date)) {errors.push("日期格式不对");}
    if(!p.title) {errors.push("标题不能为空");}
    if(!p.department) {errors.push("部门不能为空");}
    if(p.title.length > 30) {errors.push("文字长度不能超过30")}
    return errors;
}