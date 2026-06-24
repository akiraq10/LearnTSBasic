///====== array of object ================
const users = [
  { username: "admin", password: "123" },
  { username: "tester", password: "456" },
  { username: "guest", password: "789" }
]


for (const user of users) {
    console.log(user.username)
    console.log(user.password)
}


//======= excercise ==============

const browsers = [
  { name: "Chrome", version: "latest" },
  { name: "Firefox", version: "latest" },
  { name: "Edge", version: "latest" }
]

for (const browser of browsers) {
   console.log(`Run test on ${browser.name} (${browser.version})`);
    
}