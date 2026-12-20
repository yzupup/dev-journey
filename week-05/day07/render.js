const summary = document.querySelector("#summary");

const sCount = dirtyPolicies.reduce((acc,p) => acc + 1,0);

const badCount = dirtyPolicies.filter(p => validate(p).length > 0).length; 
// console.log("条数:", dirtyPolicies.length);
// console.log("每条结果:", dirtyPolicies.map(p => validate(p)));
// console.log("badCount:", badCount);
// const badCount = 999;

const ul = document.querySelector("#policy-list");

summary.textContent = `共${sCount}条,其中${badCount}条有问题`;
                        
ul.innerHTML = "";
dirtyPolicies.forEach(p => {
    const li = document.createElement("li");
    li.textContent = `${p.date} ${p.title}`;
    const errors = validate(p);
    if(errors.length > 0) {
        li.classList.add("error");
        li.textContent += `-${errors.join(";")}`;
    }
    ul.append(li);
}



)