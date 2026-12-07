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
