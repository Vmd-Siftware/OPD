require('dotenv').config();
const express = require('express');
const mysql = require('mysql2/promise');
const path = require('path');

const app = express();
const port = Number(process.env.PORT || 3000);
app.use(express.json({limit:'25mb'}));
app.use(express.static(__dirname));

function createPool(cfg){
  return mysql.createPool({
    host: cfg.host, port: Number(cfg.port || 3306), user: cfg.user, password: cfg.password || '', database: cfg.database,
    waitForConnections: true, connectionLimit: 10, charset: 'utf8mb4'
  });
}
let dbConfig={host:process.env.DB_HOST || 'localhost',port:Number(process.env.DB_PORT || 3306),user:process.env.DB_USER || 'root',password:process.env.DB_PASSWORD || '',database:process.env.DB_NAME || 'hospital_opd'};
let pool=createPool(dbConfig);

const keys=['data','deletedData','departments','settings','prescriptions'];

app.get('/api/db/config',(req,res)=>{
  res.json({ok:true,host:dbConfig.host,port:dbConfig.port,user:dbConfig.user,database:dbConfig.database,databaseConfigured:Boolean(dbConfig.host&&dbConfig.user&&dbConfig.database)});
});

app.post('/api/db/test', async (req,res)=>{
  const b=req.body||{};
  const cfg={host:String(b.host||'').trim(),port:Number(b.port||3306),user:String(b.user||'').trim(),password:String(b.password||''),database:String(b.database||'').trim()};
  if(!cfg.host||!cfg.user||!cfg.database||!Number.isInteger(cfg.port)||cfg.port<1||cfg.port>65535) return res.status(400).json({ok:false,error:'Invalid database settings.'});
  let testPool;
  try{
    testPool=createPool(cfg);
    await testPool.query('SELECT 1');
    if(b.apply===true){
      const oldPool=pool;
      pool=testPool; dbConfig=cfg;
      testPool=null;
      oldPool.end().catch(()=>{});
    }
    res.json({ok:true,applied:b.apply===true,message:b.apply===true?'Database connection applied.':'Database connection successful.'});
  }catch(e){
    res.status(503).json({ok:false,error:'MySQL connection failed.',detail:e.message});
  }finally{ if(testPool) await testPool.end().catch(()=>{}); }
});

app.get('/api/health', async (req,res)=>{
  try { await pool.query('SELECT 1'); res.json({ok:true,database:true}); }
  catch(e){ res.status(503).json({ok:false,database:false,error:e.message}); }
});

app.get('/api/state', async (req,res)=>{
  try{
    const [rows]=await pool.query('SELECT state_key,state_json FROM app_state WHERE state_key IN (?)', [keys]);
    const state={data:[],deletedData:[],departments:{},settings:{},prescriptions:{}};
    rows.forEach(r=>{ state[r.state_key]=typeof r.state_json==='string'?JSON.parse(r.state_json):r.state_json; });
    const exists=rows.length>0;
    res.json({...state,exists});
  }catch(e){res.status(500).json({error:'Database read failed',detail:e.message});}
});

app.post('/api/state', async (req,res)=>{
  const body=req.body||{};
  const values={
    data:Array.isArray(body.data)?body.data:[],
    deletedData:Array.isArray(body.deletedData)?body.deletedData:[],
    departments:(body.departments&&typeof body.departments==='object')?body.departments:{},
    settings:(body.settings&&typeof body.settings==='object')?body.settings:{},
    prescriptions:(body.prescriptions&&typeof body.prescriptions==='object')?body.prescriptions:{}
  };
  let conn;
  try{
    conn=await pool.getConnection();
    await conn.beginTransaction();
    for(const k of keys){
      await conn.query(`INSERT INTO app_state (state_key,state_json) VALUES (?,?) ON DUPLICATE KEY UPDATE state_json=VALUES(state_json)`,[k,JSON.stringify(values[k])]);
    }
    await conn.commit();
    res.json({ok:true,savedAt:new Date().toISOString()});
  }catch(e){ if(conn) await conn.rollback(); res.status(500).json({ok:false,error:'Database save failed',detail:e.message}); }
  finally{ if(conn) conn.release(); }
});

app.get('*',(req,res)=>res.sendFile(path.join(__dirname,'index.html')));

app.listen(port,()=>console.log(`Hospital OPD V56 running at http://localhost:${port}`));
