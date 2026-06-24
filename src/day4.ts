//====================Array===============

const users = ["admin", "tester", "guest"]

console.log(users[0])
console.log(users[1])
console.log(users[2])
console.log(users.length)

for (let i = 0; i < users.length; i++) {
    console.log(users[i])
}

for (let i = 0; i < users.length; i++) {
    console.log(`Login with ${users[i]}`)
}


//================== exercise ==============

const browsers =['chrome','firefox','edge']

for (let index = 0; index < browsers.length; index++) {
    console.log(`Login on ${browsers[index]}`);
    
}