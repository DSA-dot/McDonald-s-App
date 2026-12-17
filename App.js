import React, { useState } from "react";
import {
  SafeAreaView, View, Text, TextInput, TouchableOpacity, ScrollView,
  StyleSheet, StatusBar, Alert
} from "react-native";

const RED = "#DA291C", YELLOW = "#FFC72C", DARK = "#202020", MUTED = "#777";

const offers = [
  { id: "OFFER10", title: "10% OFF your next order", detail: "Enjoy a little something extra.", tag: "10% OFF", color: "#FFF0E9" },
  { id: "MEALDEAL", title: "Meal time made better", detail: "Save on a selected meal combo.", tag: "MEAL DEAL", color: "#FFF7D9" },
  { id: "FRIES", title: "A little fries treat", detail: "A special deal on a fan favourite.", tag: "SPECIAL", color: "#FCE8E8" }
];

const rewards = [
  { id: "R1", name: "Small Fries", points: 150, emoji: "🍟" },
  { id: "R2", name: "McSundae", points: 250, emoji: "🍦" },
  { id: "R3", name: "Cheeseburger", points: 400, emoji: "🍔" }
];

function PrimaryButton({ title, onPress, outline = false }) {
  return <TouchableOpacity onPress={onPress} style={[styles.button, outline && styles.outlineButton]}>
    <Text style={[styles.buttonText, outline && { color: RED }]}>{title}</Text>
  </TouchableOpacity>;
}

function Header({ title, subtitle }) {
  return <View style={styles.header}>
    <Text style={styles.brand}>M<Text style={{color:YELLOW}}>●</Text>D</Text>
    <View style={{flex:1}}>
      <Text style={styles.headerTitle}>{title}</Text>
      {!!subtitle && <Text style={styles.subtle}>{subtitle}</Text>}
    </View>
    <Text style={{fontSize:22}}>🛍️</Text>
  </View>;
}

export default function App() {
  const [page, setPage] = useState("Login");
  const [loggedIn, setLoggedIn] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("Guest");
  const [points, setPoints] = useState(650);
  const [redeemed, setRedeemed] = useState([]);
  const [claimed, setClaimed] = useState([]);

  const login = () => {
    if (!email.trim() || !password.trim()) {
      Alert.alert("Missing details", "Please enter your email and password.");
      return;
    }
    setName(email.split("@")[0] || "Member");
    setLoggedIn(true);
    setPage("Home");
  };

  const logout = () => {
    setLoggedIn(false);
    setPage("Login");
    setPassword("");
  };

  const redeem = (item) => {
    if (redeemed.includes(item.id)) {
      Alert.alert("Already redeemed", "This demo reward has already been redeemed.");
      return;
    }
    if (points < item.points) {
      Alert.alert("Not enough points", "Keep exploring to earn more points.");
      return;
    }
    setPoints(points - item.points);
    setRedeemed([...redeemed, item.id]);
    Alert.alert("Reward redeemed!", `${item.name} has been added to your rewards.`);
  };

  const claim = (item) => {
    if (claimed.includes(item.id)) return Alert.alert("Offer saved", "This offer is already in your wallet.");
    setClaimed([...claimed, item.id]);
    Alert.alert("Offer saved!", `${item.title} is now in your offers wallet.`);
  };

  const navItems = [{label:"Home",icon:"⌂"},{label:"Offers",icon:"％"},{label:"Redeem",icon:"★"},{label:"Profile",icon:"●"}];

  if (!loggedIn) {
    return <SafeAreaView style={styles.safe}>
      <StatusBar barStyle="dark-content" backgroundColor="#FFF"/>
      <ScrollView contentContainerStyle={styles.loginWrap} keyboardShouldPersistTaps="handled">
        <View style={styles.logoCircle}><Text style={styles.logoM}>M</Text></View>
        <Text style={styles.kicker}>WELCOME TO THE GOOD TIMES</Text>
        <Text style={styles.loginTitle}>Good food.{'\n'}Good moments.</Text>
        <Text style={styles.subtle}>Sign in to discover offers and rewards.</Text>
        <View style={styles.form}>
          <Text style={styles.label}>EMAIL ADDRESS</Text>
          <TextInput value={email} onChangeText={setEmail} placeholder="you@example.com" keyboardType="email-address" autoCapitalize="none" style={styles.input}/>
          <Text style={styles.label}>PASSWORD</Text>
          <TextInput value={password} onChangeText={setPassword} placeholder="Enter your password" secureTextEntry style={styles.input}/>
          <TouchableOpacity onPress={() => Alert.alert("Password help", "Password reset can be connected to the backend in the next phase.")} style={{alignSelf:"flex-end",marginTop:12}}>
            <Text style={{color:RED,fontWeight:"700"}}>Forgot password?</Text>
          </TouchableOpacity>
          <PrimaryButton title="Sign in" onPress={login}/>
          <PrimaryButton title="Continue as demo guest" outline onPress={() => {setName("Guest");setLoggedIn(true);setPage("Home");}}/>
        </View>
        <Text style={styles.footnote}>Demo experience • Not an official McDonald's application</Text>
      </ScrollView>
    </SafeAreaView>;
  }

  const renderHome = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title={`Hi, ${name} 👋`} subtitle="What are you craving today?"/>
    <View style={styles.hero}>
      <Text style={styles.heroEyebrow}>YOUR NEXT FAVOURITE</Text>
      <Text style={styles.heroTitle}>Make today{'\n'}a little tastier.</Text>
      <Text style={styles.heroCopy}>Discover something delicious and enjoy member-only treats.</Text>
      <TouchableOpacity style={styles.yellowButton} onPress={() => setPage("Offers")}><Text style={styles.yellowButtonText}>Explore offers  →</Text></TouchableOpacity>
      <Text style={styles.heroEmoji}>🍔 🍟 🥤</Text>
    </View>
    <View style={styles.pointsCard}>
      <View><Text style={styles.whiteSmall}>YOUR REWARDS BALANCE</Text><Text style={styles.pointsNumber}>★ {points} points</Text></View>
      <TouchableOpacity onPress={() => setPage("Redeem")}><Text style={styles.pointsLink}>Redeem →</Text></TouchableOpacity>
    </View>
    <View style={styles.sectionHead}><Text style={styles.sectionTitle}>Made for you</Text><TouchableOpacity onPress={() => setPage("Offers")}><Text style={styles.redLink}>See all</Text></TouchableOpacity></View>
    {offers.slice(0,2).map(o => <View key={o.id} style={[styles.offerCard,{backgroundColor:o.color}]}><View style={styles.offerTag}><Text style={styles.offerTagText}>{o.tag}</Text></View><Text style={styles.cardTitle}>{o.title}</Text><Text style={styles.subtle}>{o.detail}</Text><TouchableOpacity onPress={() => claim(o)}><Text style={styles.redLink}>{claimed.includes(o.id)?"Saved to wallet":"View offer →"}</Text></TouchableOpacity></View>)}
  </ScrollView>;

  const renderOffers = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Offers" subtitle="A little extra happiness, just for you."/>
    <View style={styles.pageIntro}><Text style={styles.pageTitle}>Deals worth{'\n'}smiling about.</Text><Text style={styles.subtle}>Save an offer to add it to your demo wallet.</Text></View>
    {offers.map(o => <View key={o.id} style={[styles.offerCard,{backgroundColor:o.color,marginBottom:16}]}>
      <View style={styles.offerTag}><Text style={styles.offerTagText}>{o.tag}</Text></View>
      <Text style={styles.cardTitle}>{o.title}</Text><Text style={styles.subtle}>{o.detail}</Text>
      <PrimaryButton title={claimed.includes(o.id)?"Saved ✓":"Save offer"} onPress={() => claim(o)} outline={!claimed.includes(o.id)}/>
      <Text style={styles.terms}>Demo offer only. Availability and terms would be configured by the business.</Text>
    </View>)}
  </ScrollView>;

  const renderRedeem = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="Redeem" subtitle="Turn points into tasty moments."/>
    <View style={styles.rewardBalance}><Text style={styles.whiteSmall}>AVAILABLE POINTS</Text><Text style={styles.pointsNumber}>★ {points}</Text><Text style={styles.whiteSmall}>Choose a reward below</Text></View>
    <Text style={styles.sectionTitle}>Your rewards</Text>
    {rewards.map(r => <View key={r.id} style={styles.rewardRow}>
      <View style={styles.rewardEmoji}><Text style={{fontSize:32}}>{r.emoji}</Text></View>
      <View style={{flex:1}}><Text style={styles.cardTitle}>{r.name}</Text><Text style={styles.subtle}>★ {r.points} points</Text></View>
      <TouchableOpacity disabled={redeemed.includes(r.id) || points < r.points} onPress={() => redeem(r)} style={[styles.smallButton,(redeemed.includes(r.id)||points<r.points)&&{backgroundColor:"#DDD"}]}><Text style={styles.smallButtonText}>{redeemed.includes(r.id)?"Done":"Redeem"}</Text></TouchableOpacity>
    </View>)}
    <Text style={styles.terms}>Points and redemptions are simulated locally for this prototype.</Text>
  </ScrollView>;

  const renderProfile = () => <ScrollView contentContainerStyle={styles.content}>
    <Header title="My account" subtitle="Your profile and activity."/>
    <View style={styles.profileHero}><View style={styles.avatar}><Text style={{fontSize:30}}>🙂</Text></View><Text style={styles.cardTitle}>{name}</Text><Text style={styles.subtle}>{email || "Demo guest account"}</Text><Text style={styles.profilePoints}>★ {points} points</Text></View>
    <View style={styles.profileItem}><Text style={styles.cardTitle}>Saved offers</Text><Text style={styles.subtle}>{claimed.length} offer(s) saved</Text></View>
    <View style={styles.profileItem}><Text style={styles.cardTitle}>Rewards redeemed</Text><Text style={styles.subtle}>{redeemed.length} reward(s) redeemed</Text></View>
    <PrimaryButton title="Sign out" onPress={logout} outline/>
  </ScrollView>;

  return <SafeAreaView style={styles.safe}>
    <StatusBar barStyle="dark-content" backgroundColor="#FFF"/>
    <View style={{flex:1}}>
      {page==="Home" ? renderHome() : page==="Offers" ? renderOffers() : page==="Redeem" ? renderRedeem() : renderProfile()}
    </View>
    <View style={styles.tabBar}>
      {navItems.map(n => <TouchableOpacity key={n.label} onPress={() => setPage(n.label)} style={styles.tab}>
        <Text style={[styles.tabIcon,{color:page===n.label?RED:MUTED}]}>{n.icon}</Text>
        <Text style={[styles.tabText,{color:page===n.label?RED:MUTED,fontWeight:page===n.label?"800":"500"}]}>{n.label}</Text>
      </TouchableOpacity>)}
    </View>
  </SafeAreaView>;
}

const styles = StyleSheet.create({
  safe:{flex:1,backgroundColor:"#FFF"}, loginWrap:{flexGrow:1,padding:26,justifyContent:"center"},
  logoCircle:{width:76,height:76,borderRadius:38,backgroundColor:YELLOW,alignItems:"center",justifyContent:"center",alignSelf:"center",marginBottom:28},
  logoM:{fontSize:48,fontWeight:"900",color:RED}, kicker:{textAlign:"center",color:RED,fontSize:11,fontWeight:"900",letterSpacing:2},
  loginTitle:{fontSize:38,fontWeight:"900",color:DARK,textAlign:"center",marginTop:12,lineHeight:43},
  subtle:{color:MUTED,fontSize:13,lineHeight:19}, form:{marginTop:32},label:{fontSize:11,fontWeight:"800",letterSpacing:1,color:DARK,marginBottom:8,marginTop:16},
  input:{height:52,borderWidth:1,borderColor:"#E5E5E5",borderRadius:12,paddingHorizontal:15,fontSize:15,backgroundColor:"#FAFAFA"},
  button:{height:52,backgroundColor:RED,borderRadius:13,alignItems:"center",justifyContent:"center",marginTop:18},
  outlineButton:{backgroundColor:"#FFF",borderWidth:1.5,borderColor:RED},buttonText:{color:"#FFF",fontSize:15,fontWeight:"800"},
  footnote:{textAlign:"center",color:"#999",fontSize:10,marginTop:32},
  content:{padding:20,paddingBottom:30},header:{flexDirection:"row",alignItems:"center",gap:12,marginBottom:22},
  brand:{fontSize:24,fontWeight:"900",color:RED,letterSpacing:-2},headerTitle:{fontSize:20,fontWeight:"900",color:DARK},
  hero:{backgroundColor:RED,borderRadius:22,padding:22,minHeight:245,overflow:"hidden"},
  heroEyebrow:{color:YELLOW,fontSize:10,fontWeight:"900",letterSpacing:1.6},heroTitle:{color:"#FFF",fontSize:34,fontWeight:"900",lineHeight:37,marginTop:12},
  heroCopy:{color:"#FFE6E3",fontSize:13,lineHeight:19,marginTop:8,maxWidth:"75%"},
  yellowButton:{backgroundColor:YELLOW,paddingVertical:12,paddingHorizontal:16,borderRadius:10,alignSelf:"flex-start",marginTop:18},
  yellowButtonText:{fontWeight:"900",color:DARK},heroEmoji:{position:"absolute",right:10,bottom:16,fontSize:30},
  pointsCard:{backgroundColor:DARK,borderRadius:17,padding:19,marginTop:17,flexDirection:"row",justifyContent:"space-between",alignItems:"center"},
  whiteSmall:{color:"#DDD",fontSize:10,fontWeight:"800",letterSpacing:1},pointsNumber:{color:YELLOW,fontSize:25,fontWeight:"900",marginTop:5},
  pointsLink:{color:YELLOW,fontWeight:"800"},sectionHead:{flexDirection:"row",justifyContent:"space-between",alignItems:"center",marginTop:26,marginBottom:12},
  sectionTitle:{fontSize:20,fontWeight:"900",color:DARK},redLink:{color:RED,fontWeight:"800",marginTop:10},
  offerCard:{padding:18,borderRadius:18,marginTop:10},offerTag:{backgroundColor:"#FFF",borderRadius:7,paddingVertical:5,paddingHorizontal:9,alignSelf:"flex-start",marginBottom:12},
  offerTagText:{color:RED,fontWeight:"900",fontSize:10,letterSpacing:1},cardTitle:{fontSize:17,fontWeight:"900",color:DARK,marginBottom:5},
  pageIntro:{marginBottom:16},pageTitle:{fontSize:32,fontWeight:"900",color:DARK,lineHeight:36,marginBottom:8},
  terms:{fontSize:10,color:"#888",lineHeight:15,marginTop:12},rewardBalance:{backgroundColor:RED,borderRadius:18,padding:22,marginBottom:25},
  rewardRow:{flexDirection:"row",alignItems:"center",padding:13,borderWidth:1,borderColor:"#EEE",borderRadius:15,marginTop:12,gap:12},
  rewardEmoji:{width:58,height:58,borderRadius:14,backgroundColor:"#FFF4D6",alignItems:"center",justifyContent:"center"},
  smallButton:{backgroundColor:RED,paddingVertical:10,paddingHorizontal:13,borderRadius:9},smallButtonText:{color:"#FFF",fontWeight:"800",fontSize:12},
  tabBar:{height:68,borderTopWidth:1,borderTopColor:"#EEE",flexDirection:"row",backgroundColor:"#FFF",paddingBottom:5},
  tab:{flex:1,alignItems:"center",justifyContent:"center"},tabIcon:{fontSize:22,fontWeight:"900"},tabText:{fontSize:10,marginTop:3},
  profileHero:{alignItems:"center",backgroundColor:"#FFF7E1",borderRadius:18,padding:25,marginBottom:18},
  avatar:{width:68,height:68,borderRadius:34,backgroundColor:"#FFF",alignItems:"center",justifyContent:"center",marginBottom:12},
  profilePoints:{fontSize:18,fontWeight:"900",color:RED,marginTop:10},profileItem:{padding:18,borderWidth:1,borderColor:"#EEE",borderRadius:14,marginBottom:12}
});
