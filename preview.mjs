import http from 'node:http';
import {readFile} from 'node:fs/promises';
const allowed=new Map([['/','index.html'],['/index.html','index.html'],['/diagnostico.html','diagnostico.html'],['/genesis.css','genesis.css'],['/genesis.mjs','genesis.mjs'],['/engine.mjs','engine.mjs']]);
const types={html:'text/html; charset=utf-8',css:'text/css; charset=utf-8',mjs:'text/javascript; charset=utf-8'};
const port=4173;
http.createServer(async(req,res)=>{
 if(!['GET','HEAD'].includes(req.method)){res.writeHead(405);return res.end();}
 const file=allowed.get((req.url||'/').split('?')[0]);
 if(!file){res.writeHead(404);return res.end('Not found');}
 try{const body=await readFile(new URL(file,import.meta.url));res.writeHead(200,{'Content-Type':types[file.split('.').pop()],'Cache-Control':'no-store','X-Content-Type-Options':'nosniff'});res.end(req.method==='HEAD'?undefined:body);}
 catch{res.writeHead(500);res.end('Preview error');}
}).listen(port,'127.0.0.1',()=>console.log('GENESIS preview: http://localhost:'+port));
