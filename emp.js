const employees = [
    { id: 1, name: "Amit", age: 25, salary: 30000, department: "IT" },
    { id: 2, name: "Rahul", age: 28, salary: 45000, department: "HR" },
    { id: 3, name: "Priya", age: 24, salary: 25000, department: "IT" },
    { id: 4, name: "Neha", age: 30, salary: 60000, department: "Finance" },
    { id: 5, name: "Karan", age: 27, salary: 40000, department: "IT" }
];




const itEmployees = employees.filter(employee => {
    return employee.department === "IT";
});

console.log("IT Department Employees:");
console.log(itEmployees);

const totalSalary = employees.reduce((total,employee) => {
    return total + employee.salary;
},0);

console.log("Total Employees Salary=");
console.log(totalSalary);

const highestSalary =employees.reduce((highest,employee)=>{
 if (employee.salary > highest.salary) {
    return employee;
 }
 else
 {
    return highest;
 }
       
});

console.log("Highest Employee Salary=");
console.log(highestSalary);

const lowestSalary= employees.reduce((lowest,employee)=>{
    if(employee.salary < lowest.salary)
    {
        return employee;

    }
    else
    {
        return lowest;
    }
});
console.log("Lowest Salary Employee=");
console.log(lowestSalary);

const highSalary=employees.filter(employee=>{
 return employee.salary > 30000;
});

console.log("High Salary Employee=");
console.log(highSalary);

const findEmployee=employees.find(employee=>{
    return employee.name==="Rahul";
});

console.log("Find Employee Rahul");
console.log(findEmployee);

const lowSalary=employees.filter(employee=>{
    return employee.salary < 35000;
});
console.log("Salary less then 35000 Employees=");
console.log(lowSalary);

const averageSalary= totalSalary / employees.length;
console.log("Average Employee Salary=");
console.log(averageSalary);

const empname=employees.map(employee=>{
    return employee.name;
});
console.log("All employees Names =");
console.log(empname);

const empage=employees.map(employee=>{
    return employee.age;
});
console.log("All Employees Age=");
console.log(empage);

const empdep=employees.map(employee=>{
    return employee.department;
});
console.log("All Employees Department=");
console.log(empdep);