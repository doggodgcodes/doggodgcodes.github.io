#!/bin/bash

# Based on format.sh
# This bot automatically fixes any broken stylesheets
node -e '
const fs = require("fs");
const path = require("path");

function getFiles(dir) {
  let results = [];
  const list = fs.readdirSync(dir);
  list.forEach(file => {
    file = path.join(dir, file);
    const stat = fs.statSync(file);
    if (stat && stat.isDirectory()) {
      if (!file.includes("node_modules") && !file.includes(".git")) {
        results = results.concat(getFiles(file));
      }
    } else if (file.endsWith(".html") || file.endsWith(".htm") || file.endsWith(".xhtml") || file.endsWith(".xht") || file.endsWith(".shtml")) {
      if (stat.size < 50 * 1024 * 1024) {
        results.push(file);
      }
    }
  });
  return results;
}

const targetFiles = getFiles(".");

targetFiles.forEach(file => {
  const content = fs.readFileSync(file, "utf-8");
  const lines = content.split("\n");

  let indentLevel = 0;
  const indentSize = 2;

  const formattedLines = lines.map(line => {
    let trimmed = line.trim();

    let result;
    
    result = trimmed.replaceAll("href=\"https://idiotspeed.neocities.org/style.css\"", "href=\"https://web.archive.org/web/20250809165651cs_/https://idiotspeed.neocities.org/style.css\"");

    return result;
  });

  fs.writeFileSync(file, formattedLines.join("\n"));
  console.log("Fixed stylesheets succesfully! " + file);
});
'
