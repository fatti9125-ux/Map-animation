/* Exercise the real deterministic renderOut logic using mock canvas methods; not a browser visual QA. */
const fs=require('fs'),path=require('path'),vm=require('vm'),assert=require('assert');
const root=path.resolve(__dirname,'..');
let calls=[];
const ctx=new Proxy({}, {get:(o,k)=>o[k]??((...args)=>calls.push([String(k),...args.map(a=>typeof a==='object'?'image:'+a.src:a)]))});
const canvas={width:1280,height:720,getContext:()=>ctx};
class Img {constructor(){this.complete=true;this.naturalWidth=1280;}set src(v){this._src=v;}get src(){return this._src}}
const fake={Image:Img,document:{getElementById:()=>canvas},console,Math,Promise,Map,Number};fake.window=fake;
vm.createContext(fake);
for(const file of ['film_config.js','map_data.js','cast.js','shots.js','engine/player.js'])vm.runInContext(fs.readFileSync(path.join(root,file),'utf8'),fake);
fake.ready.then(()=>{
 for(const [t,expected] of [[0.5,'S01'],[2.5,'S01'],[5,'S02'],[7.5,'S03'],[9.5,'S03']]){
  calls=[];assert.equal(fake.renderOut(t),expected);const first=JSON.stringify(calls);
  calls=[];assert.equal(fake.renderOut(t),expected);assert.equal(JSON.stringify(calls),first);
  assert(calls.some(a=>a[0]==='drawImage'),'No image at '+t);
  if(t===9.5)assert(calls.some(a=>String(a[1]).includes('listener-reaction.svg')),'Reaction not selected');
 }
 console.log('PASS: deterministic drawing commands for 5 sample times; expected scene and reaction. Not a browser screenshot test.');
}).catch(e=>{console.error(e);process.exit(1)});
