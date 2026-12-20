import React,{useEffect,useRef} from 'react';
import { Animated,Platform,View } from 'react-native';
import {useReducedMotion} from './NavigationMotion';
import { colors } from './ui';
export function LibrarySkeleton({ columns = 1, label = 'Loading library' }: { columns?: number; label?: string }) {
 const poster = columns > 1;
 return <LoadingPulse label={label}>
  <View style={{gap: 24, padding: 24}}>
   {Array.from({length: poster ? 2 : 3}, (_, row) => <View key={row} style={{flexDirection:'row', gap:16}}>
    {Array.from({length: columns}, (_, column) => <View key={column} style={{flex:1, flexDirection:poster?'column':'row', gap:16, alignItems:poster?'stretch':'center'}}>
     <View style={[{backgroundColor:colors.pale,borderRadius:12},poster?{width:'100%',aspectRatio:0.73}:{width:48,height:48}]} />
     <View style={{gap:8, width:poster?'80%':'48%'}}>
      <View style={{height:16,borderRadius:8,backgroundColor:colors.line}} />
      <View style={{width:'60%',height:8,borderRadius:8,backgroundColor:colors.line}} />
     </View>
    </View>)}
   </View>)}
  </View>
 </LoadingPulse>;
}
export function LoadingPulse({label,children}:{label:string;children:React.ReactNode}) {
 const opacity=useRef(new Animated.Value(1)).current;const reduced=useReducedMotion();
 useEffect(()=>{if(reduced){opacity.setValue(1);return;}const pulse=Animated.loop(Animated.sequence([Animated.timing(opacity,{toValue:.45,duration:750,useNativeDriver:Platform.OS!=='web'}),Animated.timing(opacity,{toValue:1,duration:750,useNativeDriver:Platform.OS!=='web'})]));pulse.start();return()=>pulse.stop();},[opacity,reduced]);
 return <Animated.View accessible accessibilityLabel={label} accessibilityState={{busy:true}} style={{opacity}}>{children}</Animated.View>;
}
export function HomeSkeleton(){return <LoadingPulse label="Loading your playlist"><View style={{gap:16}}><View style={{height:160,borderRadius:16,backgroundColor:colors.surface}}/>{[0,1,2].map(i=><View key={i} style={{height:80,borderRadius:16,backgroundColor:colors.surface}}/>)}</View></LoadingPulse>;}
