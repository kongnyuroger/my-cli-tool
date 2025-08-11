#!/usr/bin/env/ node
import os from "node:os"
import fs from "node:fs"
import * as readline from "readline/promises"
import {stdin as input, stdout as output, cwd} from "node:process"
import path from "node:path";

const userInfor = os.userInfo();
console.log("we are going to take you through creating a package.json file")
const rl = readline.createInterface({input, output})

const projectName = await rl.question(`name? (${path.basename(cwd())})`)
const version = await rl.question("version: (1.0.0)")
const description = await rl.question("description: ")
const entryPoint = await rl.question("entry point: (index.js)")
const testCommand = await rl.question("test command: (jest)")
const  gitRepo= await rl.question("git repository: ")

const keywordsStr = await rl.question("keywords: ")

const keywords = keywordsStr.split(',')
//const author = await rl.question(`author: (${userInfor.username}`)
const license = await rl.question("linces: (ICS)")


const packageData = {
  name: projectName || path.basename(cwd()),
  version: version || "1.0.0",
  description,
  main: entryPoint || "index.js",
  script:{
    test: testCommand || "jest",
  },
  gitRepo,
  keywords,
  author: userInfor.username,
  license: license || "ICS"
};

const filePath = path.join(cwd(), "package2.json");
console.log(JSON.stringify(packageData, null, 2))

const submit = await rl.question("Is this OK? (Yes) ")
if(submit === "" || submit === "yes" || submit === "y"){
  fs.writeFileSync(filePath, JSON.stringify(packageData, null, 2));
}
else {
  console.log("Aborted by user")
  rl.close();
}

console.log(`Created package.json at ${filePath}`);


rl.close();