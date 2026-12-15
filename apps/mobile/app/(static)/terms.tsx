import { Pressable, ScrollView, Text, View } from "react-native";
import { useTheme } from "../../src/theme";
import { SafeAreaView } from "react-native-safe-area-context";
import { useRouter } from "expo-router";

export default function TermsOfService() {
  const router = useRouter();
  const { styles } = useTheme();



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
            <Text style={styles.tits}>terms of service</Text>
            <Text style={styles.subh}>
              Last updated: November 30, 2026
            </Text>

            <View style={styles.section} />

            <View style={{ width: "100%" }}>
              <Text style={styles.h3}>1. What GoodPuppy is</Text>
              <Text style={styles.smallTextSection}>
                GoodPuppy (goodpuppy.app) is a free tool to keep score of
                points (PuppyPoints) and rewards between people who know each
                other. It is run by Riley, based in the United Kingdom
                (contact: elumi@elumi.sh).
              </Text>
              <Text style={styles.smallTextSection}>
                By creating an account or using the site you accept these
                terms.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>2. Minimum age</Text>
              <Text style={styles.smallTextSection}>
                GoodPuppy is for adults 18 and over only. If we find out
                someone is a minor, we will close their account and delete
                their data.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>3. Your account</Text>
              <Text style={styles.smallTextSection}>
                You must provide a valid email and a password only you know.
                You are responsible for what happens under your account. You
                can be in one group at a time.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>4. Groups and roles</Text>
              <Text style={styles.smallTextSection}>
                A group has 2 to 6 people with the role Owner or Puppy (the
                names can be customized). Owners add or remove points, manage
                the shop, approve redemptions, invite and promote others.
                Puppies request redemptions.
              </Text>
              <Text style={styles.smallTextSection}>
                Invitations use a code that expires in 48 hours and works
                once. Anyone can leave a group at any time.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>5. PuppyPoints and rewards</Text>
              <Text style={styles.smallTextSection}>
                PuppyPoints (or whatever name you choose) are only a symbolic
                record: they are not money, have no monetary value, and
                cannot be bought, sold or transferred outside the app.
              </Text>
              <Text style={styles.smallTextSection}>
                Rewards are agreements between the people in the group.
                GoodPuppy does not deliver or verify them and is not
                responsible for them being fulfilled.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>6. Responsible use</Text>
              <Text style={styles.smallTextSection}>
                Use GoodPuppy only voluntarily and with the consent of
                everyone in the group. Do not use it to pressure, coerce,
                harass, control or harm anyone, for illegal purposes, to
                access other people's accounts, or to disrupt the service.
              </Text>
              <Text style={styles.smallTextSection}>
                If anyone feels uncomfortable, they can leave the group or
                delete their account in Settings.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>7. Your content</Text>
              <Text style={styles.smallTextSection}>
                Names, reasons, rewards and other text you write are your
                responsibility and are only visible to your group. You allow
                us only to store and display them so the service works. How
                personal data is handled is explained in the Privacy Policy.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>8. Intellectual property</Text>
              <Text style={styles.smallTextSection}>
                The code, the GoodPuppy brand, the design and the avatars
                belong to the service's operator. You may use the service,
                but not copy or resell it.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>9. Availability and changes</Text>
              <Text style={styles.smallTextSection}>
                GoodPuppy is a personal project provided "as is". There may
                be outages, changes or data loss; it runs on modest,
                self-managed infrastructure. We may change or shut down the
                service and, if so, will give reasonable notice.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>10. Liability</Text>
              <Text style={styles.smallTextSection}>
                To the extent the law allows, we are not liable for indirect
                damages, for loss of data or points, or for agreements,
                disputes or decisions between people in the group.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>11. Suspension and closure</Text>
              <Text style={styles.smallTextSection}>
                You can delete your account in Settings at any time. We may
                suspend or close accounts that break these terms.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>12. Changes to these terms</Text>
              <Text style={styles.smallTextSection}>
                We may update these terms; the date above shows the latest
                version. If you keep using the service after a change, you
                accept it.
              </Text>
            </View>

            <View style={{ width: "100%", marginTop: 20 }}>
              <Text style={styles.h3}>13. Governing law and contact</Text>
              <Text style={styles.smallTextSection}>
                English law applies, and disputes go to the courts of England
                and Wales. Write to us at elumi@elumi.sh.
              </Text>
            </View>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}