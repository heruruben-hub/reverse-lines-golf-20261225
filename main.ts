import fs from "node:fs";
const name = fs.readdirSync("/input")[0];
const text = fs.readFileSync("/input/" + name, "utf8");
const lines = text.split("\n");
if (text.endsWith("\n")) lines.pop();
const out = text ? lines.map((l) => [...l].reverse().join("")).join("\n") + "\n" : "";
fs.writeFileSync("/output/" + name.slice(0, -3) + ".out", out);
