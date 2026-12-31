import { useRef, useState } from 'react';
import { Image, Linking, Pressable, ScrollView, StyleSheet, Text, TextInput, View, useWindowDimensions } from 'react-native';
import type { ScrollViewInstance } from 'react-native';

const GREEN = '#087829';
const DEEP_GREEN = '#087425';
const PALE_GREEN = '#e4ffeb';
const GRAY = '#737783';
const PROGRAMS = [
  'COUPLE YOGA', 'ANIMAL YOGA FOR KIDS', 'SPECIAL WEIGHT LOSS',
  'DIET SUGGESTIONS', 'THERAPEUTIC YOGA', 'PRENATAL YOGA',
];
const BLURB = "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s.";
const LINKS = ['HOME', 'ABOUT US', 'ACADEMY', 'SERVICES', 'NAYATAN WELLNESS', 'FITNESS SERVICES', 'SPA', 'CERTIFICATE', 'CAREER', 'CONTACT US'];
const PROGRAM_IMAGES = [require('../images/program-couple.jpg'), require('../images/program-kids.jpg'), require('../images/program-weight.jpg'), require('../images/program-diet.jpg'), require('../images/program-therapy.jpg'), require('../images/program-prenatal.jpg')];

function Label({ children, style }: { children: string; style?: object }) {
  return <Text style={[styles.label, style]}>{children}</Text>;
}

function Button({ children, dark = false, onPress }: { children: string; dark?: boolean; onPress?: () => void }) {
  return <Pressable onPress={onPress} style={[styles.button, dark && styles.buttonDark]}><Text style={[styles.buttonText, dark && styles.buttonTextDark]}>{children}</Text></Pressable>;
}

function PhotoPanel({ variant = 'soft', style }: { variant?: 'soft' | 'warm' | 'light' | 'green'; style?: object }) {
  const variantStyle = variant === 'warm' ? styles.photo_warm : variant === 'light' ? styles.photo_light : variant === 'green' ? styles.photo_green : styles.photo_soft;
  return <View accessibilityLabel="Reference photo area; original project photo was not supplied" style={[styles.photo, variantStyle, style]} />;
}

export default function HomeScreen() {
  const { width } = useWindowDimensions();
  const mobile = width < 760;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [message, setMessage] = useState('');
  const scroll = useRef<ScrollViewInstance>(null);
  const positions = useRef<Record<string, number>>({});
  const goTo = (key: string) => scroll.current?.scrollTo({ y: positions.current[key] ?? 0, animated: true });
  const target: Record<string, string> = { HOME: 'hero', 'ABOUT US': 'welcome', 'NAYATAN WELLNESS': 'welcome', ACADEMY: 'programs', SERVICES: 'programs', 'FITNESS SERVICES': 'appointment', SPA: 'appointment', CERTIFICATE: 'programs', CAREER: 'appointment', 'CONTACT US': 'footer' };

  return (
    <ScrollView ref={scroll} style={styles.page} contentContainerStyle={styles.pageContent}>
      <View style={styles.topbar}>
        <View style={styles.topInner}>
          <Text style={styles.topContact}>Call : +9112345 67890   |   Email : info@nayatan.com</Text>
          {!mobile && <View style={styles.socialTop}><Image source={require('../images/top-social-icons.png')} resizeMode="stretch" style={styles.topSocialImage}/><Pressable onPress={() => goTo('footer')}><Text style={styles.storePill}>Organic Store</Text></Pressable></View>}
        </View>
      </View>
      <View style={styles.nav}>
        <View style={[styles.navInner, mobile && styles.navInnerMobile]}>
          <Image source={require('../images/29456881f36e46e2cdcbad31e7bf2275dd5f83fb.png')} accessibilityLabel="Nayatan Wellness logo" resizeMode="contain" style={styles.headerLogo} />
          {!mobile && <View style={styles.navLinks}>{LINKS.filter(x => x !== 'NAYATAN WELLNESS').map((x, i) => <Pressable key={x} onPress={() => goTo(target[x])}><Text style={[styles.navLink, i === 0 && styles.navActive]}>{x}</Text></Pressable>)}</View>}
          {mobile && <Text style={styles.menu}>☰</Text>}
        </View>
      </View>

      <View onLayout={e => { positions.current.hero = e.nativeEvent.layout.y; }} style={[styles.hero, { minHeight: mobile ? 520 : Math.max(560, width * 0.43) }]}>
        <Image source={require('../images/86a91a07c04f830f9af1252f8de6ad0b0e7e35ae.png')} resizeMode="cover" style={styles.heroImage} />
        <View style={[styles.heroBox, mobile && styles.heroBoxMobile]}>
          <Text style={styles.heroTitle}>YOU CANNOT DO YOGA{'\n'}YOGA IS YOUR NATURAL STATE</Text>
          <Button onPress={() => goTo('welcome')}>READ MORE</Button>
        </View>
      </View>

      <View onLayout={e => { positions.current.welcome = e.nativeEvent.layout.y; }} style={[styles.welcome, mobile && styles.column]}>
        <View style={[styles.welcomeCopy, mobile && styles.full]}>
          <Text style={styles.welcomeTitle}>WELCOME TO</Text>
          <Text style={styles.welcomeSub}>NAYATAN WELLNESS</Text>
          <Text style={styles.body}><Text style={styles.bodyStrong}>Nayatan Wellness</Text> is a registered wellness center with the mission of honoring and embracing each individual’s journey toward personal growth, wellbeing, and fulfillment. We offer quality yoga and wellness programs to people of all ages and from all walks of life, along with specialized courses designed to help retain yoga as a lifelonglearning process.</Text>
          <Button dark onPress={() => goTo('programs')}>READ MORE</Button>
        </View>
        <Image source={require('../images/welcome-yoga.jpg')} resizeMode="cover" style={[styles.welcomeImage, mobile && styles.welcomeImageMobile]} />
      </View>

      <View onLayout={e => { positions.current.programs = e.nativeEvent.layout.y; }} style={styles.programs}>
        <Label style={styles.sectionTitle}>SPECIAL PROGRAMMES</Label>
        <Image source={require('../images/section-ornament.png')} resizeMode="stretch" style={styles.sectionOrnament}/>
        <Text style={styles.subtitle}>Nayatan Wellness Center Featured Program.</Text>
        <View style={[styles.programGrid, mobile && styles.programGridMobile]}>
          {PROGRAMS.map((p, i) => <View key={p} style={[styles.program, mobile && styles.programMobile, !mobile && width < 1100 && styles.programTablet]}>
            <Image source={PROGRAM_IMAGES[i]} resizeMode="cover" style={styles.programImage} />
            <Text style={styles.programTitle}>{p}</Text>
            <Text style={styles.programText}>{BLURB}</Text>
          </View>)}
        </View>
      </View>

      <View onLayout={e => { positions.current.appointment = e.nativeEvent.layout.y; }} style={[styles.appointment, mobile && styles.appointmentMobile]}>
        <Image source={require('../images/appointment-yoga.jpg')} resizeMode="cover" style={styles.appointmentImage}/>
        <View style={[styles.formCard, mobile && styles.formCardMobile]}>
          <Text style={styles.formTitle}>MAKE AN APPOINTMENT</Text>
          <TextInput placeholder="Name" placeholderTextColor="#fff" value={name} onChangeText={setName} style={styles.input}/>
          <TextInput placeholder="Email" placeholderTextColor="#fff" keyboardType="email-address" value={email} onChangeText={setEmail} style={styles.input}/>
          <TextInput placeholder="Phone" placeholderTextColor="#fff" keyboardType="phone-pad" value={phone} onChangeText={setPhone} style={styles.input}/>
          <TextInput placeholder="Message" placeholderTextColor="#fff" multiline value={message} onChangeText={setMessage} style={[styles.input, styles.messageInput]}/>
          <Button onPress={() => goTo('footer')}>SUBMIT</Button>
        </View>
      </View>

      <View style={styles.testimonials}>
        <Label style={styles.sectionTitle}>WHAT PEOPLE SAY ABOUT US</Label>
        <Image source={require('../images/section-ornament.png')} resizeMode="stretch" style={styles.sectionOrnament}/>
        <Text style={styles.subtitle}>Don’t take our word. See our testimonials.</Text>
        <View style={[styles.quoteRow, mobile && styles.column]}>{[1,2].map(n => <View key={n} style={styles.quoteCard}><Text style={styles.quoteText}>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book.</Text><View style={styles.person}><Image source={require('../images/testimonial-person.jpg')} resizeMode="cover" style={styles.avatarPhoto}/><Text style={styles.personName}>People Name</Text></View></View>)}</View>
      </View>

      <View style={[styles.packageBanner, mobile && { height: width * 467 / 1793, minHeight: 0 }]}>
        <Image source={require('../images/package-banner.jpg')} accessibilityLabel="Choose your package and start your training banner" resizeMode="stretch" style={StyleSheet.absoluteFill}/>
      </View>

      <View onLayout={e => { positions.current.footer = e.nativeEvent.layout.y; }} style={[styles.footer, mobile && styles.footerMobile]}>
        <View style={styles.footerColumn}><View style={styles.footerLogo}><Image source={require('../images/29456881f36e46e2cdcbad31e7bf2275dd5f83fb.png')} accessibilityLabel="Nayatan Wellness logo" resizeMode="contain" style={styles.footerLogoImage} /></View><Text style={styles.footerText}>Nayatan Wellness is a holistic wellness center dedicated to honoring and supporting each individual’s journey toward personal growth, balance, and inner peace.</Text><Image source={require('../images/footer-social-icons.png')} resizeMode="contain" style={styles.footerSocialImage}/></View>
        <View style={styles.footerColumn}><Text style={styles.footerHeading}>CONTACT US</Text><Text style={styles.footerLabel}>ADDRESS</Text><Pressable onPress={() => Linking.openURL('https://maps.google.com/?q=Shop+No.+928,+Iconic+Shyamal,+Shyamal+Cross+Road,+Ahmedabad+380015')}><Text style={styles.footerText}>Shop No. 928, Iconic Shyamal,{ '\n'}Shyamal Cross Road, Shyamal{ '\n'}Ahmedabad - 380015</Text></Pressable><Text style={styles.footerLabel}>MOBILE</Text><Pressable onPress={() => Linking.openURL('tel:+911234567890')}><Text style={styles.footerText}>+91 12345 67890</Text></Pressable><Text style={styles.footerLabel}>PHONE</Text><Pressable onPress={() => Linking.openURL('tel:+911234567890')}><Text style={styles.footerText}>+91 12345 67890</Text></Pressable><Text style={styles.footerLabel}>EMAIL</Text><Pressable onPress={() => Linking.openURL('mailto:info@nayatan.com')}><Text style={styles.footerText}>info@nayatan.com</Text></Pressable></View>
        <View style={styles.footerColumn}><Text style={styles.footerHeading}>QUICK LINK</Text>{LINKS.filter(x => x !== 'NAYATAN WELLNESS').map(x => <Pressable key={x} onPress={() => goTo(target[x])}><Text style={styles.footerItem}>▪  {x}</Text></Pressable>)}</View>
        <View style={styles.footerColumn}><Text style={styles.footerHeading}>SPECIAL</Text>{['Couple Yoga','Animal Yoga For Kids','Special Gentle Weight Loss Programme','Diet Suggestions','Therapeutic Yoga','Prenatal Yoga'].map(x => <Text key={x} style={styles.footerItem}>▪  {x}</Text>)}</View>
      </View>
      <View style={styles.copyright}><Text style={styles.copyrightText}>© 2018 Race Yoga All Rights Reserved | Design &amp; Developed By Mayur Web Technology</Text></View>
      <Pressable style={styles.sideStore}><Text style={styles.sideStoreText}>Organic Store</Text></Pressable>
      <Pressable onPress={() => goTo('hero')} style={styles.backTop}><Text style={styles.backTopText}>↑</Text></Pressable>
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  page:{flex:1,backgroundColor:'#fff'}, pageContent:{alignItems:'stretch'}, topbar:{height:50,backgroundColor:GREEN,justifyContent:'center'}, topInner:{width:'90%',alignSelf:'center',flexDirection:'row',justifyContent:'space-between',alignItems:'center'}, topContact:{color:'#fff',fontSize:16,fontWeight:'600'}, socialTop:{flexDirection:'row',alignItems:'center',gap:34}, topSocialImage:{width:255,height:36}, socialText:{color:'#fff',fontWeight:'700',fontSize:16}, storePill:{backgroundColor:'#fff',color:GREEN,borderRadius:25,paddingHorizontal:22,paddingVertical:9,fontWeight:'700'}, nav:{height:122,backgroundColor:'#fff'}, navInner:{width:'82%',height:'100%',alignSelf:'center',flexDirection:'row',alignItems:'center',justifyContent:'space-between'}, navInnerMobile:{width:'90%'}, headerLogo:{width:210,height:90}, navLinks:{flexDirection:'row',alignItems:'center',justifyContent:'space-between',flex:1,marginLeft:65},navLink:{fontSize:15,fontWeight:'600',color:'#080808',paddingVertical:18,marginHorizontal:8},navActive:{color:GREEN,borderBottomWidth:5,borderBottomColor:GREEN},menu:{fontSize:28,color:GREEN}, hero:{justifyContent:'center',paddingLeft:'10%',overflow:'hidden',backgroundColor:'#fff'},heroImage:{position:'absolute',right:0,top:0,width:'55%',height:'100%'},heroBox:{backgroundColor:'rgba(12,125,50,.84)',width:630,minHeight:245,padding:34,justifyContent:'center',gap:28},heroBoxMobile:{width:'90%',padding:24,minHeight:205},heroTitle:{fontSize:32,lineHeight:44,color:'#fff',fontWeight:'300'},button:{alignSelf:'flex-start',borderWidth:1.5,borderColor:'#fff',borderRadius:35,minWidth:165,paddingVertical:14,paddingHorizontal:24,alignItems:'center'},buttonDark:{borderColor:'#111'},buttonText:{fontSize:17,color:'#fff',fontWeight:'500'},buttonTextDark:{color:'#111'},welcome:{flexDirection:'row',minHeight:505,marginTop:28},column:{flexDirection:'column'},welcomeCopy:{width:'50%',backgroundColor:PALE_GREEN,paddingHorizontal:'9%',paddingTop:40,paddingBottom:35,justifyContent:'flex-start'},full:{width:'100%'},welcomeImage:{width:'50%',minHeight:450},welcomeImageMobile:{width:'100%',height:310,minHeight:310},welcomeTitle:{fontSize:54,fontWeight:'900',lineHeight:60,color:'#050505'},welcomeSub:{fontSize:37,fontWeight:'800',color:GREEN,marginTop:8,marginBottom:32},body:{fontSize:17,lineHeight:27,color:GRAY,marginBottom:30},bodyStrong:{color:GREEN,fontWeight:'800'},photo:{backgroundColor:'#e7eeee'},photo_soft:{backgroundColor:'#e6eeee'},photo_warm:{backgroundColor:'#e8e0d4'},photo_light:{backgroundColor:'#edf1f4'},photo_green:{backgroundColor:'#16843c'},programs:{paddingHorizontal:'10%',paddingTop:42,paddingBottom:36,alignItems:'center'},label:{fontSize:42,fontWeight:'800',color:GREEN,textAlign:'center'},sectionTitle:{marginBottom:10},ornament:{flexDirection:'row',alignItems:'center',gap:12,marginBottom:15},sectionOrnament:{width:250,height:21,marginBottom:15},rule:{height:2,width:85,backgroundColor:GREEN},om:{fontSize:18,color:'#fa363d'},subtitle:{fontSize:18,color:GRAY,marginBottom:40,textAlign:'center'},programGrid:{width:'100%',flexDirection:'row',flexWrap:'wrap',justifyContent:'space-between',rowGap:34},programGridMobile:{flexDirection:'column',alignItems:'center'},program:{width:'31%',alignItems:'center'},programTablet:{width:'48%'},programMobile:{width:'100%',marginBottom:12},programImage:{width:'100%',height:225},programTitle:{fontSize:29,fontWeight:'800',color:GREEN,textAlign:'center',marginTop:16,marginBottom:14},programText:{fontSize:15,lineHeight:23,color:GRAY,textAlign:'center',maxWidth:410},appointment:{minHeight:690,padding:45,justifyContent:'center',overflow:'hidden',backgroundColor:'#f6f7f9'},appointmentImage:{position:'absolute',right:0,top:0,width:'53%',height:'100%'},appointmentMobile:{padding:20,minHeight:660},formCard:{width:'42%',minWidth:440,alignSelf:'flex-start',marginLeft:'6%',backgroundColor:DEEP_GREEN,padding:36,gap:26,alignItems:'center'},formCardMobile:{width:'100%',minWidth:0,marginLeft:0,padding:24},formTitle:{fontSize:34,color:'#fff',fontWeight:'800',textAlign:'center',marginBottom:8},input:{alignSelf:'stretch',borderWidth:2,borderColor:'#fff',height:54,paddingHorizontal:16,color:'#fff',fontSize:15},messageInput:{height:135,textAlignVertical:'top',paddingTop:14},testimonials:{paddingHorizontal:'10%',paddingTop:38,paddingBottom:45,alignItems:'center'},quoteRow:{width:'100%',flexDirection:'row',gap:30,marginTop:3},quoteCard:{flex:1,minHeight:190,borderWidth:1,borderColor:'#bbd9c2',paddingHorizontal:34,paddingTop:28,marginBottom:10},quoteText:{fontSize:16,lineHeight:27,color:GRAY},person:{flexDirection:'row',alignItems:'center',marginTop:22,marginBottom:-28},avatarPhoto:{width:68,height:68,borderRadius:40,borderWidth:2,borderColor:'#b9d7c0'},personName:{marginLeft:16,fontSize:16,fontWeight:'700'},packageBanner:{minHeight:400,alignItems:'center',justifyContent:'center',padding:30,gap:44,backgroundColor:GREEN},packageTitle:{fontSize:43,fontWeight:'800',color:'#fff',textAlign:'center'},footer:{backgroundColor:'#1e222e',paddingHorizontal:'10%',paddingTop:24,paddingBottom:30,flexDirection:'row',justifyContent:'space-between',gap:35},footerMobile:{flexDirection:'column',paddingHorizontal:28},footerColumn:{flex:1},footerLogo:{backgroundColor:'#fff',alignSelf:'flex-start',paddingHorizontal:13,paddingVertical:6,borderRadius:5,alignItems:'center',marginBottom:26},footerLogoImage:{width:185,height:72},footerText:{fontSize:14,lineHeight:22,color:'#c0c1c6'},footerSocial:{fontSize:23,color:'#eee',marginTop:22},footerSocialImage:{width:292,height:59,marginTop:22},footerHeading:{fontSize:23,color:'#fff',fontWeight:'700',marginBottom:22},footerLabel:{fontSize:14,color:'#fff',fontWeight:'700',marginTop:12},footerItem:{fontSize:14,lineHeight:27,color:'#c1c2c7'},copyright:{backgroundColor:'#272e3d',minHeight:62,justifyContent:'center',alignItems:'center',paddingHorizontal:20},copyrightText:{color:'#c7c8cc',fontSize:14,textAlign:'center'},sideStore:{position:'absolute',right:0,top:690,backgroundColor:GREEN,borderTopLeftRadius:25,borderBottomLeftRadius:25,paddingHorizontal:15,paddingVertical:26},sideStoreText:{color:'#fff',fontWeight:'700',writingDirection:'rtl',transform:[{rotate:'-90deg'}]},backTop:{position:'absolute',right:25,bottom:92,width:56,height:56,borderWidth:3,borderColor:'#ef3842',alignItems:'center',justifyContent:'center'},backTopText:{fontSize:40,color:'#ef3842',lineHeight:46},
});
