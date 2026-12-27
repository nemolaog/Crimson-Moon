const fs=require('node:fs')
const path=require('node:path')
const out=path.join(__dirname,'public')
fs.mkdirSync(out,{recursive:true})
for(const file of ['index.html','privacy.html','world.js','sequences.js','art.js','journey.js','game.js','locale.js','cloud.js','auth.js']){
 fs.copyFileSync(path.join(__dirname,file),path.join(out,file))
}
