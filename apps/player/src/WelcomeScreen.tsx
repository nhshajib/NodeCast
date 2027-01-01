import {Aurora} from './Aurora';
import {mobileAndroid, useThemeChoice} from './theme';
import {H2,H1} from './ui';
import { PlainSection } from './AuditPrimitives';
import BrandMark from './BrandMark';
import { Text } from './Typography';
import React from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Button, Icon, colors, u } from './ui';
export default function WelcomeScreen({ onStart, onDemo }: { onStart: () => void; onDemo: () => void }) {
  useThemeChoice();
  const {width,height,fontScale} = useWindowDimensions();
  const split = width >= 620 && width > height && fontScale <= 1.3;
  const compact = height < 660 || width/fontScale < 360;
  if (mobileAndroid) return <SafeAreaView style={u.root}>
    <ScrollView contentContainerStyle={{flexGrow:1,padding:compact?16:24,gap:24,
      justifyContent:'center',maxWidth:split?920:520,width:'100%',alignSelf:'center'}}>
      <View style={{flexDirection:split?'row':'column',alignItems:split?'center':'stretch',gap:32}}>
        <View style={{flex:split?1:undefined,gap:16}}>
          <View style={[u.row,{gap:8}]}><BrandMark size={36}/><Text style={u.h2}>GlowTV</Text></View>
          {!split && <View style={{height:compact?76:136,marginHorizontal:-24}}>
            <Aurora animated/>
          </View>}
          <H1 style={[u.display,{fontSize:compact?34:42,lineHeight:compact?40:50}]}>Your TV,{fontScale>1.2?' ':'\n'}beautifully lit.</H1>
          <Text style={u.body}>Watch live TV, movies and series from your own playlist.</Text>
        </View>
        <View style={{width:split?'42%':undefined,gap:12}}>
          <Button title="Add playlist" icon="add" onPress={onStart}/>
          <Button title="Explore demo" variant="secondary" onPress={onDemo}/>
          <Text style={[u.small,{textAlign:'center'}]}>No GlowTV account needed.</Text>
        </View>
      </View>
    </ScrollView>
  </SafeAreaView>;
  return <SafeAreaView style={u.root}><ScrollView contentContainerStyle={{ flexGrow: 1, padding: 24, gap: 32, justifyContent: 'space-between' }}><View style={[u.row, { gap: 8 }]}><BrandMark size={36} /><H2 style={[u.h2, { fontSize: 22 }]}>GlowTV</H2></View><PlainSection><Icon name="tv-outline" size={48} color={colors.secondary} /><H1 style={[u.h1, { fontSize: 32, lineHeight: 40 }]}>Your TV,{'\n'}beautifully lit.</H1><Text style={u.body}>Connect your playlist. Watch live TV, movies and series in one place.</Text></PlainSection><View style={{ gap: 16 }}><Button title="Get started" icon="arrow-forward" onPress={onStart} /><Button title="Explore demo" variant="secondary" onPress={onDemo} /><Text style={[u.small, { textAlign: 'center' }]}>Free. No account needed. Bring your own content.</Text></View></ScrollView></SafeAreaView>;
}
