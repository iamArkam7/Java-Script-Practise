const employees=[
    {id:1,name:"virat",age:38,salary:30000,department:"HR"},
     {id:2,name:"Rohit",age:40,salary:25000,department:"HR"},
      {id:3,name:"ishan",age:28,salary:40000,department:"IT"},
       {id:4,name:"Shubman",age:27,salary:65000,department:"FINANCE"},
        {id:5,name:"hardik",age:25,salary:50000,department:"IT"},
];

const totalSalary=employees.reduce((total,employee)=>{
      return total + employee.salary;
},0);

console.log("Total Salary Of All employees");
console.log(totalSalary);

const highestsalary=employees.reduce((highest,employee)=>{
      if(employee.salary > highest.salary)
      {
        return employee; 
      }
      else
      {
        return highest;
      }
});

console.log("Highest Salary employee is");
console.log(highestsalary);

const lowestSalary=employees.reduce((lowest,employee)=>{
    if(employee.salary<lowest.salary)
    {
        return employee;
    }  
    else{
        return lowest;
    }
});
console.log("Lowest Salary employee is =");
console.log(lowestSalary);

const empfind=employees.find(employee=>{
    return employee.name ==="Shubman";
});
console.log("Finded Employee is =");
console.log(empfind);

const empsalary=employees.find(employee=>{
    return employee.salary ===30000;
});
console.log("Finded Employee Salary IS=");
console.log(empsalary);

const empdepartment=employees.filter(employee=>{
    return employee.department ==="HR";
});
console.log("Find Employee which is in HR Department=");
console.log(empdepartment);

const empsalaryfilter=employees.filter(employee=>{
    return employee.salary > 38000;
});
console.log("Employee whose Salary higher then 30000=");
console.log(empsalaryfilter);
const findemp=employees.map(employee=>{
    return employee.name;

});
console.log("All Employees name are=");
console.log(findemp);
//all emp age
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

const lowSalary=employees.filter(employee=>{
    return employee.salary < 35000;
});
console.log("Salary less then 35000 Employees=");
console.log(lowSalary);

const itEmployees = employees.filter(employee => {
    return employee.department === "IT";
});

console.log("IT Department Employees:");
console.log(itEmployees);