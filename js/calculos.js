'use strict';
function calcular(gross,tips,factor,threshold,days=30){
 if(![gross,tips,threshold].every(Number.isFinite)||gross<0||tips<0||threshold<=0||![48,32,3].includes(factor)||![28,29,30,31].includes(days))throw new RangeError('Datos inválidos');
 const cents=n=>Math.round(n*100);
 const g=cents(gross), t=cents(threshold), net=Math.round(g*(100-factor)/100);
 const target=Math.ceil(t*100/(100-factor));
 return {net:net/100,excluded:(g-net)/100,tips:cents(tips)/100,factor,threshold:t/100,eligible:net>=t,shortfall:Math.max(0,t-net)/100,target:target/100,additional:Math.max(0,target-g)/100,sbc:net/(100*days)};
}
if(typeof module!=='undefined')module.exports={calcular};