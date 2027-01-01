import React, {useEffect, useState} from 'react';
import {AppState, Linking, View} from 'react-native';
import {Button, u} from './ui';
import {Text} from './Typography';
import {appVersion} from './releases';
import {newerMobileRelease} from './mobileRelease';

const feed = 'https://raw.githubusercontent.com/nhshajib/NodeCast/main/apps/player/android-mobile/download.json';
type Status = {release?: ReturnType<typeof newerMobileRelease>; busy?: boolean; error?: string};
let status: Status = {};
let nextCheck = 0;
const listeners = new Set<(value: Status)=>void>();
function publish(value: Status) {
  status = value;
  listeners.forEach(listener=>listener(value));
}
async function check(manual = false) {
  if (status.busy || (!manual && Date.now() < nextCheck)) return;
  publish({release:status.release,busy:true});
  const controller = new AbortController();
  const timer = setTimeout(()=>controller.abort(),8000);
  try {
    const response = await fetch(feed,{signal:controller.signal,credentials:'omit'});
    if (!response.ok) throw Error('Unavailable');
    const release = newerMobileRelease(await response.json(),appVersion);
    nextCheck = Date.now()+86400000;
    publish({release});
  } catch {
    nextCheck = Date.now()+3600000;
    publish({release:status.release,error:'Could not check for updates. Try again later.'});
  } finally { clearTimeout(timer); }
}

export default function AndroidUpdate({settings=false}:{settings?:boolean}) {
  const [{release,busy,error},setStatus] = useState(status);
  const [hidden,setHidden] = useState('');
  useEffect(()=>{
    listeners.add(setStatus);
    setStatus(status);
    void check();
    const sub = AppState.addEventListener('change',state=>{if(state==='active') void check();});
    return ()=>{sub.remove();listeners.delete(setStatus);};
  },[]);
  if (!settings && (!release || hidden===release.version)) return null;
  return <View style={u.card}>
    <Text accessibilityLiveRegion="polite" style={u.label}>
      {release ? 'GlowTV '+release.version+' is available' : 'GlowTV '+appVersion}
    </Text>
    {error ? <Text style={u.body}>{error}</Text> : release ?
      <Text style={u.body}>Open the APK and choose Update to keep your profiles.</Text> :
      <Text style={u.body}>{busy?'Checking for updates…':'You’re up to date.'}</Text>}
    {release && <Button title="Download update" onPress={()=>void Linking.openURL(release.url).catch(()=>
      publish({...status,error:'Could not open the download. Visit glowtv.app/download/android/.'}))}/>}
    {settings ? <Button variant="secondary" title="Check for updates" busy={busy} onPress={()=>void check(true)}/> :
      <Button variant="secondary" title="Later" onPress={()=>setHidden(release?.version || '')}/>}
  </View>;
}
