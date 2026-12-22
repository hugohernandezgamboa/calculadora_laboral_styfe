'use strict';
const assert=require('node:assert/strict');
const {calcular,indemnizacion,factorHistorico,resumenPeriodos}=require('../js/calculos.js');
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
// Regresión de la captura mensual: ordenar, conservar ceros y no inventar meses.
const resumen=resumenPeriodos([{y:2026,m:3,g:15000},{y:2026,m:1,g:0},{y:2026,m:2,g:20000}], 'B');
assert.deepEqual(resumen.items.map(r=>r.m),[1,2,3]);
assert.equal(resumen.items[0].g,0);
assert.equal(resumen.items[0].eligible,false);
assert.equal(resumen.gross,35000);
assert.equal(resumen.known,3);
assert.equal(resumen.daily,35000/3/30);
assert.throws(()=>resumenPeriodos([{y:2026,m:1,g:0},{y:2026,m:1,g:100}],'B'),RangeError);
assert.throws(()=>resumenPeriodos([{y:2026,m:1,g:NaN}],'B'),RangeError);
const historico=resumenPeriodos([{y:2024,m:12,g:10000},{y:2025,m:7,g:20000},{y:2025,m:10,g:20000},{y:2026,m:3,g:20000}],'A');
assert.equal(historico.items[0].eligible,null);
assert.equal(historico.known,3);
assert.deepEqual(historico.items.map(r=>r.factor),[null,60,55,48]);
assert.equal(historico.gross,70000);
assert.equal(historico.net,27400);
assert.equal(factorHistorico(2026,12,'C'),3);
assert.equal(factorHistorico(2027,1,'C'),null);
console.log('Pruebas matemáticas completadas.');
