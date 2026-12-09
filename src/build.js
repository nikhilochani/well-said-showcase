// Builds the app: injects src/content.json into src/template.html and writes index.html.
// Run: node src/build.js
const fs=require("fs"),path=require("path");
const dir=__dirname,d=JSON.parse(fs.readFileSync(path.join(dir,"content.json"),"utf8"));
for(const id in d.L){const l=d.L[id];
 if(l.cards.length!==10)throw new Error(id+": needs 10 examples");
 if(l.qs.length!==4)throw new Error(id+": needs 4 questions");
 l.qs.forEach(q=>{const c=l.cards[q.ex];if(!c)throw new Error(id+": bad example index");
  if([c.say,c.weak,c.avoid,c.peer,c.grp].includes(q.a))throw new Error(id+": question reuses example text")})}
const json=JSON.stringify(d).replace(/</g,"\\u003c");
fs.writeFileSync(path.join(dir,"..","index.html"),fs.readFileSync(path.join(dir,"template.html"),"utf8").replace("__DATA__",json));
console.log("Built index.html:",Object.keys(d.L).length,"lessons");
