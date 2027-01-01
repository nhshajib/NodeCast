import test from 'node:test';
import assert from 'node:assert/strict';
import {newerMobileRelease} from '../src/mobileRelease.ts';
function record(version) {
 const tag='android-v'+version;
 return {edition:'android',version,tag,prerelease:false,file:'GlowTV.apk',url:'https://github.com/nhshajib/NodeCast/releases/download/'+tag+'/GlowTV.apk'};
}
test('mobile update compares numeric versions and ignores old or installed releases',()=>{
 assert.equal(newerMobileRelease(record('1.0.10'),'1.0.9').version,'1.0.10');
 for(const version of ['1.0.7','1.0.6']) assert.equal(newerMobileRelease(record(version),'1.0.7'),null);
});
test('rejects other editions, previews and arbitrary download URLs',()=>{
 for(const changes of [{edition:'tv'},{prerelease:true},{url:'https://example.com'},{version:'invalid'}])
   assert.throws(()=>newerMobileRelease({...record('1.1.0'),...changes},'1.0.7'));
});
