import fs from "node:fs"
const f = fs.readdirSync("/input")[0]
let t = fs.readFileSync("/input/"+f, "utf8")
t = t.replace(/[^\n]+/g, s => [...s].reverse().join(""))
if (t && !t.endsWith("\n")) t += "\n"
fs.writeFileSync("/output/"+f.slice(0,-2)+"out", t)
