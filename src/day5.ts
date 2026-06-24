//=====================Object ========================
const user = {
    username: "admin",
    password: "123456",
    role: "tester"
}

console.log(user.username);
console.log(user.password);
console.log(user.role);


const loginData = {
    username: "admin",
    password: "123456"
}

console.log(`Login with ${loginData.username}`)
console.log(`Password: ${loginData.password}`)


//============ exercise ==========
const employee = {
   name: "Khoi",
   age: 37,
   job: "Tester"
}
console.log(`Name: ${employee.name}`);
console.log(`Age: ${employee.age}`);
console.log(`Job: ${employee.job}`);

const keys = Object.keys(employee) as (keyof typeof employee)[]

for (const key of keys) {
    console.log(`${key}: ${employee[key]}`)
}



