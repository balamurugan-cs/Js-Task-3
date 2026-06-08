let employees = [
  {id:1, name:"Rahul", salary:25000},
  {id:2, name:"Kiran", salary:30000},
  {id:3, name:"Navi", salary:40000}
];


console.log("All Employees:");
for (let i = 0; i < employees.length; i++) {
  console.log(employees[i].id + " - " + employees[i].name + " - " + employees[i].salary);
}

let highest = employees[0];
for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary > highest.salary) {
    highest = employees[i];
  }
}
console.log("Highest Salary : " + highest.name + " - " + highest.salary); 
let lowest = employees[0];
for (let i = 1; i < employees.length; i++) {
  if (employees[i].salary < lowest.salary) {
    lowest = employees[i];
  }
}
console.log("Lowest Salary : " + lowest.name + " - " + lowest.salary);
console.log("Total Employees : " + employees.length);
let totalSalary = 0;
for (let i = 0; i < employees.length; i++) {
  totalSalary += employees[i].salary;
}
console.log("Total Salary Expenditure : " + totalSalary);