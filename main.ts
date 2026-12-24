import fs from"fs"
let file=fs.readdirSync("/input")[0],
raw=fs.readFileSync("/input/"+file)+"",
all=raw?raw.split("\n"):[]
raw.at(-1)=="\n"&&all.pop()
fs.writeFileSync("/output/"+file.slice(0,-2)+"out",all.map(row=>[...row].reverse().join("")+"\n").join(""))
