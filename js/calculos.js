'use strict';
function calcular(gross,tips,factor,threshold){
 if(![gross,tips,threshold].every(Number.isFinite)||gross<0||tips<0||threshold<=0||![36,30,12].includes(factor))throw new RangeError('Datos inválidos');
 const cents=n=>Math.round(n*100);
 const g=cents(gross), t=cents(threshold), net=Math.round(g*(100-factor)/100);
 const target=Math.ceil(t*100/(100-factor));
 return {net:net/100,excluded:(g-net)/100,tips:cents(tips)/100,factor,threshold:t/100,eligible:net>=t,shortfall:Math.max(0,t-net)/100,target:target/100,additional:Math.max(0,target-g)/100,sbc:net/3000};
}
if(typeof module!=='undefined')module.exports={calcular};