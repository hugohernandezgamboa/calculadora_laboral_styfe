'use strict';
const assert=require('node:assert/strict');
const {calcular,indemnizacion}=require('../js/calculos.js');
for(const [gross,tips,factor,days,expected,eligible] of [[20000,1500,48,31,10400,true],[10000,0,32,30,6800,false],[9000,0,3,28,8730,false],[0,100,3,31,0,false]]){
 const r=calcular(gross,tips,factor,9582.47,days);
 assert.equal(r.net,expected);assert.equal(r.eligible,eligible);assert.ok(Math.abs(r.sbc-expected/days)<1e-8);
}
assert.equal(indemnizacion(Array(6).fill(12000),1).subtotal,44000);
assert.equal(indemnizacion([6000,8000,10000,12000,14000,16000],.5).subtotal,36666.67);
assert.equal(indemnizacion(Array(6).fill(0),0).subtotal,0);
assert.throws(()=>indemnizacion([100],1),RangeError);
assert.throws(()=>indemnizacion(Array(6).fill(100),-1),RangeError);
assert.throws(()=>calcular(-1,0,48,9582.47,31),RangeError);
console.log('Pruebas matemáticas completadas.');
