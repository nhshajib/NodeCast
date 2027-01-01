import React, {useEffect, useRef} from 'react';
import {palette} from './designTokens';
import {AccessibilityInfo, Animated, Easing, StyleSheet, View} from 'react-native';
import Svg, {Defs, LinearGradient, Path, Stop} from 'react-native-svg';

// Native interpretation of the React Bits Aurora demo. Move the whole
// light field on the compositor so no paths are rebuilt during a frame.
export function Aurora({animated=false}: {animated?:boolean}) {
  const phase = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (!animated) return;
    let active = true;
    const drift = Animated.timing(phase, {
      toValue:1, duration:1600, easing:Easing.out(Easing.sin), useNativeDriver:true,
      isInteraction:false,
    });
    const update = (reduce:boolean) => {
      if (!active) return;
      if (reduce) drift.stop();
      else drift.start();
    };
    AccessibilityInfo.isReduceMotionEnabled().then(update).catch(()=>{});
    const sub = AccessibilityInfo.addEventListener('reduceMotionChanged',update);
    return () => { active=false; sub.remove(); drift.stop(); };
  }, [animated,phase]);
  return <View pointerEvents="none" style={[StyleSheet.absoluteFill,{overflow:'hidden'}]}>
    <Animated.View style={{position:'absolute',left:-64,right:-64,top:0,bottom:0,
      transform:[{translateX:phase.interpolate({inputRange:[0,1],outputRange:[-42,42]})}]}}>
      <Svg width="100%" height="100%" viewBox="0 0 500 400" preserveAspectRatio="none">
        <Defs>
          <LinearGradient id="spectrum" x1="0%" y1="0%" x2="100%" y2="0%">
            <Stop offset="0" stopColor={palette.primary.link}/>
            <Stop offset=".5" stopColor={palette.primary.action}/>
            <Stop offset="1" stopColor={palette.primary.onDark}/>
          </LinearGradient>
        </Defs>
        {Array.from({length:24},(_,i)=><Path key={i}
          d={`M0 ${190+i*4} C130 ${-180+i*18} 290 ${640-i*24} 500 ${100+i*6}`}
          stroke="url(#spectrum)" strokeOpacity={i === 0 ? .95 : .32} strokeWidth={i===0?4:2} fill="none"/>)}
      </Svg>
    </Animated.View>
  </View>;
}
