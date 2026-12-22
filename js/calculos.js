'use strict';
let parametros=typeof module!=='undefined' ? require('../parametros.json') : null;
function configurarParametros(p){if(!p||!p.version||!Array.isArray(p.salarios)||!Array.isArray(p.factores))throw Error('Parámetros no disponibles');parametros=p}
const cents=n=>Math.round(n*100);
function calcular(gross,tips,factor,threshold,days=30){
 if(![gross,tips,factor,threshold].every(Number.isFinite)||gross<0||tips<0||threshold<=0||factor<0||factor>=100||Math.abs(factor*100-Math.round(factor*100))>1e-8||![28,29,30,31].includes(days))throw new RangeError('Datos inválidos');
 const g=cents(gross),t=cents(threshold),rate=10000-Math.round(factor*100),raw=g*rate,net=Math.round(raw/10000),target=Math.ceil(t*10000/rate);
 return {net:net/100,excluded:(g-net)/100,tips:cents(tips)/100,factor,threshold:t/100,eligible:raw>=t*10000,shortfall:Math.max(0,Math.ceil((t*10000-raw)/10000))/100,target:target/100,additional:Math.max(0,target-g)/100,sbc:net/(100*days)};
}
function indemnizacion(meses,anios){
 if(!Array.isArray(meses)||meses.length!==6||!meses.every(n=>Number.isFinite(n)&&n>=0)||(anios!==null&&(!Number.isFinite(anios)||anios<0)))throw new RangeError('Datos inválidos');
 const promedio=meses.reduce((s,n)=>s+Math.round(n*100),0)/600;
 const diario=promedio/30;
 const red=n=>Math.round(n*100)/100;
 const tres=red(diario*90), veinte=anios===null?null:red(diario*20*anios);
 return {promedio,diario,tres,veinte,subtotal:veinte===null?null:red(tres+veinte)};
}



function buscarVigencia(lista,y,m){const k=y+'-'+String(m).padStart(2,'0');return lista.find(r=>k>=r.desde&&(!r.hasta||k<=r.hasta))||null}
function factorHistorico(y,m,c){if(!['A','B','C'].includes(c)||!Number.isInteger(y)||!Number.isInteger(m)||m<1||m>12)throw RangeError('Periodo inválido');if(!parametros)throw Error('Parámetros no disponibles');return buscarVigencia(parametros.factores,y,m)?.maximos[c]??null}
function umbralHistorico(y,m){if(!parametros)throw Error('Parámetros no disponibles');const dato=buscarVigencia(parametros.salarios,y,m);return dato?cents(dato.diario*365/12)/100:null}
function resumenPeriodos(rows,c){
 if(!Array.isArray(rows)||rows.length<1||rows.length>12)throw RangeError('Número de meses inválido');
 const seen=new Set();
 const items=rows.map(r=>{
 const key=r.y*12+r.m;if(seen.has(key)||!Number.isFinite(r.g)||r.g<0||r.g>100000000)throw RangeError('Ingreso o periodo inválido');seen.add(key);
 const factor=factorHistorico(r.y,r.m,c),threshold=umbralHistorico(r.y,r.m),g=cents(r.g)/100;
 const v=factor!==null&&threshold!==null?calcular(g,0,factor,threshold,new Date(r.y,r.m,0).getDate()):null;
 return {...r,g,key,factor,net:v?.net??(factor===null?null:cents(g*(100-factor)/100)/100),threshold,eligible:v?.eligible??null,shortfall:v?.shortfall??null,target:v?.target??null,additional:v?.additional??null,sbc:v?.eligible?v.sbc:null}
 }).sort((a,b)=>a.key-b.key);
 const gross=items.reduce((s,r)=>s+cents(r.g),0)/100,known=items.filter(r=>r.net!==null),net=known.reduce((s,r)=>s+cents(r.net),0)/100;return {items,gross,net,known:known.length,monthly:gross/items.length,daily:gross/items.length/30,netDaily:known.length?net/known.length/30:null,netMonthly:known.length?net/known.length:null}
}

// Estimación parcial: toma únicamente los seis meses completos y consecutivos
// hasta el último periodo cerrado capturado. No usa meses futuros o en curso.
function estimacionTresMeses(items,currentKey){
 const closed=items.filter(r=>r.key<currentKey).sort((a,b)=>a.key-b.key);
 if(!closed.length)return {estado:'faltan'};
 const end=closed.at(-1).key,from=end-5,keys=Array.from({length:6},(_,i)=>from+i),six=keys.map(k=>closed.find(r=>r.key===k));
 const missing=keys.filter((k,i)=>!six[i]);
 if(missing.length)return {estado:'faltan',from,end,missing};
 if(six.some(r=>r.factor===null))return {estado:'validar',from,end};
 const r=indemnizacion(six.map(x=>x.g),null);
 return {estado:'ok',from,end,bruto:six.reduce((sum,row)=>sum+cents(row.g),0)/100,diario:r.diario,tres:r.tres};
}
if(typeof module!=='undefined')module.exports={calcular,indemnizacion,estimacionTresMeses,factorHistorico,umbralHistorico,resumenPeriodos,configurarParametros};
