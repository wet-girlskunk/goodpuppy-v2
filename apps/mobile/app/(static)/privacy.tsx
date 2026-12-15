
import { Pressable, ScrollView, Text, View } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";
import { useTheme } from "../../src/theme";

export default function Privacy() {
  const router = useRouter();
  const { styles } = useTheme();

  function onBackPress() {
    router.back();
  }

  return (
    <SafeAreaView style={styles.safe}>
      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{ flexGrow: 1 }}
      >
        <View style={styles.thebigwrap}>
          <Pressable onPress={() => router.replace("/")}>
          <Text style={styles.link}>{"back"}</Text>
        </Pressable>

          <View style={styles.content}>
            <Text style={styles.tits}>privacy policy</Text>

            <Text style={styles.subh}>
              Last updated: November 30, 2026
            </Text>

            <View style={styles.section} />

            <View style={{ width: "100%" }}>
              <Text style={styles.h3}>1. Who is responsible</Text>
              <Text style={styles.smallTextSection}>
                Riley, based in the United Kingdom, is responsible for the processing of data on goodpuppy.app. Contact: elumi@elumi.sh.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>2. What data we collect</Text>
              <Text style={styles.smallTextSection}>
                Account: email, password (stored encrypted, never in plain text), display name, avatar (one of the preset ones), language and role.
              </Text>
              <Text style={styles.smallTextSection}>
                Group content: point entries with their reason, rewards, redemptions, balances, and the custom names of the currency and roles.
              </Text>
              <Text style={styles.smallTextSection}>
                Technical data: when you connect, the server and Cloudflare may log your IP address and basic browser data for security and operation.
              </Text>
              <Text style={styles.smallTextSection}>
                We do not ask for location, contacts, photos or payment data.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>3. What we use it for</Text>
              <Text style={styles.smallTextSection}>
                Only to create your account, show your group, calculate balances, process redemptions, keep things secure and answer your questions. We do not sell your data, run ads or build profiles, and we use no third-party analytics.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>4. Who sees your data</Text>
              <Text style={styles.smallTextSection}>
                People in your group see your name, avatar, role, balance and entries. Your email is not shown to anyone in the group. Anyone who opens an invitation code sees, even without an account, the inviter's name, avatar and role. Beyond that, only the person running the service has access.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>5. Storage on your device</Text>
              <Text style={styles.smallTextSection}>
                We use no tracking cookies. We store in your browser only what is needed: your session, language, theme and palette (localStorage), a temporary sign-up draft (sessionStorage), and cached app files so it loads fast (service worker). You can clear them from your browser; you will be signed out.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>6. Providers and transfers</Text>
              <Text style={styles.smallTextSection}>
                Cloudflare delivers the site files and may process technical connection data, which may happen outside the UK.
              </Text>
              <Text style={styles.smallTextSection}>
                The database runs on our own self-managed infrastructure in the UK. If this changes, we will update this policy.
              </Text>
              <Text style={styles.smallTextSection}>
                The Ko-fi button leads to an external site with its own policy; we do not send it your data.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>7. How long we keep it</Text>
              <Text style={styles.smallTextSection}>
                While you have an account. If you delete it in Settings, we erase your email, password, name, avatar and membership. Entries you created stay in the group history, unlinked from your account. If you were the last person in the group, the whole group is deleted. If we keep backups, deleted data disappears from them as they rotate.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>8. Security</Text>
              <Text style={styles.smallTextSection}>
                We use HTTPS, store passwords encrypted and limit access to each group. No system is infallible and, since the service runs on modest infrastructure, we cannot guarantee absolute security.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>9. Your rights</Text>
              <Text style={styles.smallTextSection}>
                Under UK data protection law (UK GDPR and the Data Protection Act 2018) you have the right to information, access, rectification, erasure and more regarding your data. You can leave the group and delete your account from Settings. For anything else (for example, requesting a copy of your data) write to elumi@elumi.sh and we will reply within the legal deadlines.
              </Text>
              <Text style={styles.smallTextSection}>
                If you think we have not respected your rights, you can contact the Information Commissioner's Office (ICO): ico.org.uk.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>10. Minors</Text>
              <Text style={styles.smallTextSection}>
                GoodPuppy is for adults 18 and over only. If we learn that a minor created an account, we will delete it.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>11. Changes to this policy</Text>
              <Text style={styles.smallTextSection}>
                If we change it, we will update the date above and, for important changes, notify you in the app.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>12. Contact</Text>
              <Text style={styles.smallTextSection}>
                For any question about your data: elumi@elumi.sh.
              </Text>
            </View>

          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
