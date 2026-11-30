import React,{useEffect,useRef,useState} from 'react';
import {ActivityIndicator,BackHandler,Linking,Pressable,StyleSheet,Text,TextInput,View} from 'react-native';
import {SafeAreaProvider,SafeAreaView} from 'react-native-safe-area-context';
import {WebView} from 'react-native-webview';
import Onboarding from './Onboarding';
const configured=process.env.EXPO_PUBLIC_SITE_URL||'';
function valid(v:string){try{const u=new URL(v);return u.protocol==='https:'&&!u.username&&!u.password;}catch{return false;}}
function Shell(){
 const [url,setUrl]=useState(valid(configured)?configured:'');
 const [draft,setDraft]=useState(configured);
 const [failed,setFailed]=useState(false);
 const [back,setBack]=useState(false);
 const web=useRef<WebView>(null);
 useEffect(()=>{const sub=BackHandler.addEventListener('hardwareBackPress',()=>{if(back){web.current?.goBack();return true;}return false;});return()=>sub.remove();},[back]);
 if(!url)return <SafeAreaView style={s.setup}><Text style={s.title}>Orthodox Chants</Text><Text>Enter the HTTPS address of your deployed website. / Διεύθυνση ιστοσελίδας</Text><TextInput style={s.input} value={draft} onChangeText={setDraft} autoCapitalize="none" autoCorrect={false} keyboardType="url" placeholder="https://your-domain.example"/><Pressable disabled={!valid(draft.trim())} style={s.button} onPress={()=>setUrl(draft.trim())}><Text style={s.white}>Connect / Σύνδεση</Text></Pressable></SafeAreaView>;
 const origin=new URL(url).origin;
 return <SafeAreaView style={s.root}><WebView ref={web} source={{uri:url}} sharedCookiesEnabled javaScriptEnabled domStorageEnabled allowsInlineMediaPlayback mediaPlaybackRequiresUserAction startInLoadingState renderLoading={()=> <ActivityIndicator style={s.loading} color="#805b36"/>} onNavigationStateChange={n=>setBack(n.canGoBack)} onError={()=>setFailed(true)} onShouldStartLoadWithRequest={r=>{if(r.url==='about:blank')return true;try{const u=new URL(r.url);if(u.origin===origin)return true;if(u.protocol==='https:')void Linking.openURL(r.url).catch(()=>{});}catch{}return false;}} style={s.root}/>{failed&&<View style={s.setup}><Text>Unable to load the library / Αδυναμία σύνδεσης</Text><Pressable style={s.button} onPress={()=>{setFailed(false);web.current?.reload();}}><Text style={s.white}>Retry / Επανάληψη</Text></Pressable><Pressable onPress={()=>{setFailed(false);setUrl('');}}><Text>Change server</Text></Pressable></View>}</SafeAreaView>;
}
export default function App(){const [intro,setIntro]=useState(true);return <SafeAreaProvider>{intro?<Onboarding onDone={()=>setIntro(false)}/>:<Shell/>}</SafeAreaProvider>;}
const s=StyleSheet.create({root:{flex:1,backgroundColor:'#faf6ed'},setup:{flex:1,justifyContent:'center',padding:24,gap:16,backgroundColor:'#faf6ed'},title:{fontSize:32,fontWeight:'700',color:'#50351f'},input:{borderWidth:1,borderColor:'#9b866d',padding:14,borderRadius:8},button:{backgroundColor:'#805b36',padding:14,borderRadius:8},white:{color:'white',textAlign:'center'},loading:{position:'absolute',top:'50%',left:'48%'}});