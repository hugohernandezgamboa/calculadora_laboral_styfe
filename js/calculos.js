'use strict';
function calcular(gross,tips,factor,threshold,days=30){
 if(![gross,tips,threshold].every(Number.isFinite)||gross<0||tips<0||threshold<=0||![48,32,3].includes(factor)||![28,29,30,31].includes(days))throw new RangeError('Datos inválidos');
 const cents=n=>Math.round(n*100);
 const g=cents(gross), t=cents(threshold), net=Math.round(g*(100-factor)/100);
 const target=Math.ceil(t*100/(100-factor));
 return {net:net/100,excluded:(g-net)/100,tips:cents(tips)/100,factor,threshold:t/100,eligible:net>=t,shortfall:Math.max(0,t-net)/100,target:target/100,additional:Math.max(0,target-g)/100,sbc:net/(100*days)};
}
if(typeof module!=='undefined')module.exports={calcular};
function indemnizacion(meses,anios){
 if(!Array.isArray(meses)||meses.length!==6||!meses.every(n=>Number.isFinite(n)&&n>=0)||!Number.isFinite(anios)||anios<0)throw new RangeError('Datos inválidos');
 const promedio=meses.reduce((s,n)=>s+Math.round(n*100),0)/600;
 const diario=promedio/30;
 const red=n=>Math.round(n*100)/100;
 const tres=red(promedio*3), veinte=red(diario*20*anios);
 return {promedio,diario,tres,veinte,subtotal:red(tres+veinte)};
}
if(typeof module!=='undefined')module.exports.indemnizacion=indemnizacion;

function factorHistorico(y,m,c){if(!['A','B','C'].includes(c)||!Number.isInteger(y)||!Number.isInteger(m)||m<1||m>12)throw RangeError('Periodo inválido');if(y===2025&&m>=7)return (m<10?{A:60,B:50,C:15}:{A:55,B:40,C:12})[c];if(y===2026)return {A:48,B:32,C:3}[c];return null}
function resumenPeriodos(rows,c){if(!Array.isArray(rows)||rows.length<1||rows.length>12)throw RangeError('Número de meses inválido');const seen=new Set();const items=rows.map(r=>{const key=r.y*12+r.m;if(seen.has(key)||!Number.isFinite(r.g)||r.g<0)throw RangeError('Ingreso o periodo inválido');seen.add(key);const factor=factorHistorico(r.y,r.m,c),gross=Math.round(r.g*100),net=factor===null?null:Math.round(gross*(100-factor)/100),threshold=r.y===2026?9582.47:r.y===2025&&r.m>=7?Math.round(278.80*365/12*100)/100:null;return {...r,g:gross/100,key,factor,net:net===null?null:net/100,threshold,eligible:net===null||threshold===null?null:net>=Math.round(threshold*100),sbc:net!==null&&threshold!==null&&net>=Math.round(threshold*100)?net/100/new Date(r.y,r.m,0).getDate():null}}).sort((a,b)=>a.key-b.key);const gross=items.reduce((s,r)=>s+Math.round(r.g*100),0)/100,known=items.filter(r=>r.net!==null),net=known.reduce((s,r)=>s+Math.round(r.net*100),0)/100;return {items,gross,net,known:known.length,monthly:gross/items.length,daily:gross/items.length/30,netDaily:known.length?net/known.length/30:null,netMonthly:known.length?net/known.length:null}}
if(typeof module!=='undefined')Object.assign(module.exports,{factorHistorico,resumenPeriodos});
