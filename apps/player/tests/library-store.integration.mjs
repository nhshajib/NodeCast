import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';

test('a failed SQLite catalogue write completes its JSON fallback and permits later writes and deletion',()=>{
 const script=String.raw`
 import {registerHooks} from 'node:module';
 import assert from 'node:assert/strict';
 const memory=new Map(); globalThis.__catalogueFallbackMemory=memory;
 const moduleURL=source=>'data:text/javascript,'+encodeURIComponent(source);
 const stubs={
 'react-native':moduleURL('export const Platform={OS:"ios"};'),
 '@react-native-async-storage/async-storage':moduleURL('const m=globalThis.__catalogueFallbackMemory; export default {getItem:async k=>m.get(k)||null,setItem:async(k,v)=>{m.set(k,v)},multiRemove:async keys=>{for(const k of keys)m.delete(k)}};'),
 'expo-sqlite':moduleURL('export async function openDatabaseAsync(){return {execAsync:async()=>{},withExclusiveTransactionAsync:async()=>{throw Error("fixture database unavailable")}}}')
 };
 registerHooks({resolve(specifier,context,next){if(stubs[specifier])return{url:stubs[specifier],shortCircuit:true};try{return next(specifier,context)}catch(error){if(specifier.startsWith(".")&&!specifier.endsWith(".ts"))return next(specifier+".ts",context);throw error}}});
 const {writeCatalog,clearCatalog}=await import('./src/libraryStore.ts');
 const item=id=>({id,name:id,group:'Fixture',kind:'live'});
 const timeout=setTimeout(()=>{console.error('Catalogue queue deadlocked');process.exit(1)},1500);
 try{
  await writeCatalog('one','live',[item('first')]);
  await writeCatalog('one','live',[item('second')]);
  await writeCatalog('two','live',[item('isolated')]);
  const key=id=>'nodecast.local.v1.'+id+'.live';
  assert.equal(JSON.parse(memory.get(key('one'))).items[0].id,'second');
  await clearCatalog('one');assert.equal(memory.has(key('one')),false);
  assert.equal(JSON.parse(memory.get(key('two'))).items[0].id,'isolated');
 }finally{clearTimeout(timeout)}
 `;
 const result=spawnSync(process.execPath,['--input-type=module','-e',script],{cwd:new URL('..',import.meta.url),encoding:'utf8',timeout:10000});
 assert.equal(result.status,0,result.stderr);
});
