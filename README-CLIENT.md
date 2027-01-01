# Έκδοση 0.2.14 — 31/12/2026

**Προεπισκόπηση, όχι παραγωγική εφαρμογή.** Η κανονική διεύθυνση δείχνει κενό μητρώο. Για να δοκιμάσετε τις υπάρχουσες ροές με επινοημένες εγγραφές, προσθέστε `?demo=1` στο URL ή χρησιμοποιήστε τον σύνδεσμο «Δοκιμή με δείγμα». Όταν το μητρώο δεν είναι συνδεδεμένο, μην εισάγετε πραγματικά προσωπικά, οικονομικά ή θεραπευτικά δεδομένα. Δεν πραγματοποιείται email, πραγματική κοινοποίηση, ανεβάσματα σε ιδιωτική αποθήκη, ή κοινή αποθήκευση ανάμεσα στα portals.

- Οι οικονομικές συμφωνίες είναι ποσοστά επί πραγματικής είσπραξης, με ανεξάρτητη παραπομπή και χώρο. Δεν υπάρχει κουμπί χειροκίνητης χρέωσης στη γραμματεία.
- Η χωριστή ενότητα «Αρχείο» αντικαταστάθηκε στον θεραπευτή από φίλτρο ολοκληρωμένων/ανενεργών συνεργασιών. Οι συνεδρίες μένουν προσβάσιμες.
- Η συνομιλία ομάδας ενεργοποιείται από τον θεραπευτή. Η πραγματική επικοινωνία απαιτεί το κοινό backend.
- Η ξεχωριστή βάση παραδίδεται στο πακέτο unity-data-hub-v2. Δεν εγκαθίσταται μέσα στα τρία UI repos.

## Ανέβασμα
Αποσυμπίεση και αντικατάσταση των αντίστοιχων αρχείων στο ήδη υπάρχον GitHub repo. Διατηρήστε το τρέχον Vercel project και root directory. Πρώτα ανοίξτε την νέα ανάπτυξη σε preview και ελέγξτε την κενή προβολή και το δείγμα. Οι παλιότερες οδηγίες κατωτέρω διατηρούνται ως ιστορικό και υπερισχύουν οι σημειώσεις αυτής της έκδοσης.

---

# Unity Therapy Client v0.2.12 — λειτουργική απλοποίηση

- Αφαιρέθηκε η ενότητα κοινοτήτων. Το chat ομάδας εμφανίζεται μόνο όταν το κοινό authenticated API παράσχει ενεργή συζήτηση και ενεργή ιδιότητα μέλους. Στο ανεξάρτητο preview η πρόσβαση παραμένει κλειστή.
- Μόνο συνθετικά δεδομένα. Όχι πραγματικά δεδομένα ή έγγραφα. Οι δοκιμές είναι τοπικές, όχι οπτική επαλήθευση browser ή live integration. Οι ιστορικές σημειώσεις παρακάτω διατηρούνται, υπερισχύουν οι νεότερες. Διατηρήστε το υπάρχον repository και τις ρυθμίσεις Vercel.

# Unity Therapy Client v0.2.11 — ενημέρωση υπάρχουσας Beta

## 0.2.11 — Περιγραφή ασκήσεων και άδεια εκτύπωσης
- Ένας τίτλος ανά θεματική/σειρά σε παράθυρο, περιγραφή θεματικής πριν από τις σειρές, «Περιγραφή της άσκησης» αντί επανάληψης της σειράς. Η προβολή θεματικής προσαρμόζεται στο περιεχόμενο.
- Κοινό αυστηρά δομημένο descriptionDoc (v:1), ασφαλής απόδοση μορφοποίησης και συμβατότητα με παλιό απλό κείμενο. Η άδεια allowPrint έχει προεπιλογή false.
- Η εφαρμογή εκτυπώνει μόνο τη συγκεκριμένη επιτρεπόμενη άσκηση μέσω απομονωμένου φύλλου, χωρίς περιβάλλον ή άλλες ασκήσεις. Η απόκρυψη/άδεια εκτύπωσης δεν είναι DRM και δεν αποκλείει φωτογραφίες οθόνης, αντίγραφα ή εκτύπωση αρχείων εκτός εφαρμογής.
- Η άδεια και το κείμενο είναι τοπικά δοκιμαστικά δεδομένα· δεν συγχρονίζονται ακόμη ανάμεσα στις εφαρμογές. Διατηρήστε τα υπάρχοντα repositories και ρυθμίσεις Vercel.

## 0.2.10 — Μεγάλο πάνελ βιβλιοθήκης
- Άμεσο άνοιγμα θεματικής σε παράθυρο σχεδόν πλήρους οθόνης, με X, πλοήγηση σε σειρές/φακέλους και επιστροφή στη θεματική χωρίς δεύτερη σελίδα. Στο κινητό προσαρμόζεται σε μία στήλη.
- Μόνο συνθετικά δεδομένα. Δεν πραγματοποιείται πραγματική διαβίβαση χρηστών, αποδεικτικών ή email. Διατηρήστε τα υπάρχοντα repositories και τις ρυθμίσεις Vercel.

## 0.2.9 — Ενδιαφέρον για θεραπεία και βιβλιοθήκη
- Στην αρχική, επιλογές δοκιμαστικής πρόσβασης: interested (και οι δύο επιλογές ενδιαφέροντος), individual (ενδιαφέρον για ομαδική), group (ενδιαφέρον για ατομική), both (καμία επιπλέον επιλογή ενδιαφέροντος). Αλλάξτε από την επιλογή στην αρχική ή με ?demoAccess=interested|individual|group|both. Αυτή δεν αποτελεί έλεγχο εξουσιοδότησης και δεν συνδέεται ακόμη με τη Γραμματεία.
- Οι σύνδεσμοι οδηγούν στην κοινή δοκιμαστική φόρμα /referral.html στο unity-therapy-secretariat-preview.vercel.app μετά την αναβάθμιση εκείνου του project. Δεν περνούν προσωπικά στοιχεία στο URL.
- Αναφορά θεραπευομένου διαθέσιμη για κάθε ολοκληρωμένη συνεδρία, ανεξάρτητα από αίτημα θεραπευτή. Στο demo δεν αποστέλλεται σε άλλον χρήστη.
- Βιβλιοθήκη: παράθυρο σειράς ασκήσεων με λίστα, αναλυτική προβολή, προηγούμενο/επόμενο, καταγραφή δοκιμαστικής προόδου. Δεν συγχρονίζεται με τις υπόλοιπες εφαρμογές.
- GitHub: αντικαταστήστε τα αρχεία του update στις ίδιες διαδρομές. Vercel, αν εγκαθίσταται αυτοτελώς από το ZIP: Root Directory apps/unity-therapy-client, Framework Preset Vite, build npm run build, output dist.
- 15 αυτοματοποιημένοι έλεγχοι Node πέρασαν και βασική παραγωγή HTML με mock DOM για κάθε τύπο πρόσβασης. Vite build, πραγματικός browser και live deployment δεν επαληθεύτηκαν. Μόνο συνθετικά δεδομένα, όχι πραγματικό θεραπευτικό αρχείο.
- Οι νεότερες σημειώσεις υπερισχύουν των ιστορικών παρακάτω.

---

## Ιστορικό προηγούμενων εκδόσεων

Κρατήστε backup και συγκρίνετε με τον ήδη εγκατεστημένο κώδικα. Ενσωματώστε τις αλλαγές μόνο στην υπάρχουσα εφαρμογή unity-therapy-client (src/main.js, src/model.js, src/style.css, package.json: μόνο έκδοση). Διατηρήστε τυχόν προσαρμογές του Developer, lockfile, εξαρτήσεις και ρυθμίσεις Work. Μην δημιουργήσετε νέο Product ή app. Εκτελέστε npm test και npm run build στο υποστηριζόμενο περιβάλλον. Δημοσιεύστε μόνο στην υπάρχουσα Beta. Επιστρέψτε το πραγματικό ενημερωμένο ZIP και αποτελέσματα ελέγχων.

## Αλλαγές 0.2.1
- Αρχική χωρίς μόνιμο δεξί πάνελ. Κλικ σε συνεδρία ανοίγει λεπτομέρειες, κλικ σε ημέρα ή κενό τις κλείνει.
- Βιβλιοθήκη πλήρους πλάτους, 3 κάρτες desktop, 2 tablet, 1 κινητό. Πηγές με πλήρες όνομα Ινστιτούτου ή όνομα θεραπευτή από τα δεδομένα.
- Θεραπευτικό πλαίσιο πάνω δεξιά σε ατομική/ομαδική, modal με λήψη ενδεικτικού αρχείου.
- Υλικό θεραπευτικής επεξεργασίας μόνο στις συνεδρίες με διαθέσιμο υλικό, πράσινη ένδειξη. Δεν υπάρχει ξεχωριστή λίστα υλικού.
- Node syntax, 3 model tests και Chromium smoke test (ενσωματωμένος κώδικας) πέρασαν. Vite build και live Beta εκκρεμούν.

## Δοκιμή αποδοχής
- Αρχική: μήνας/εβδομάδα/λίστα, επόμενος/προηγούμενος μήνας, κίτρινο ατομικές και ροζ ομαδικές, επιλογή ημερομηνίας, φίλτρα.
- Συνεδρία: λεπτομέρειες και δοκιμαστική δήλωση/ακύρωση απουσίας.
- Βιβλιοθήκη: θεματικές, αναζήτηση, φίλτρο πηγής, άνοιγμα, πρόοδος, λήψη εικονικού TXT.
- Ατομική/ομαδική: πρόγραμμα, ιστορικό, πλαίσιο, ενδεικτικά αρχεία.
- Αναφορά: διαθέσιμη μόνο μετά από ολοκληρωμένη συνεδρία, 10 ερωτήσεις, 4 βήματα, αυτόματα εικονικά μεταδεδομένα, διατήρηση πρόχειρου στην καρτέλα, δοκιμαστική υποβολή, εκτύπωση/αποθήκευση PDF από τον browser.
- Επικοινωνία και προφίλ, κινητό.

## Περιορισμοί
Μόνο UI prototype. Μην εισάγετε πραγματικές θεραπευτικές πληροφορίες. Δεν έχει auth, PostgreSQL, server-side authorization, email, πραγματικά αρχεία/βίντεο, πραγματική αποστολή αναφοράς ή μόνιμη αποθήκευση. Η κατάσταση χάνεται στην ανανέωση. PDF μέσω διαλόγου εκτύπωσης (επιλογή Αποθήκευση ως PDF), όχι απευθείας αρχείο. Εξώφυλλα με διακριτικά χρώματα αντί πραγματικών εικόνων. Ένας εικονικός θεραπευτής και μία ομάδα. Πραγματικές πολλαπλές ομάδες, διαχείριση περιεχομένου από γραμματεία, ιδιωτικά downloads και συγχρονισμός αποτελούν επόμενη φάση. Δεν έχουν επαληθευτεί οι εγγενείς δυνατότητες Fusebase για ευαίσθητα δεδομένα.


## 0.2.2 — Ψηφιακό ιστορικό (Beta prototype)
Κοινό history-schema.js: μόνο ερωτήσεις και επισημάνσεις, χωρίς αρχικές απαντήσεις ή εισαγωγή. Οι τίτλοι πλοήγησης είναι οργανωτικοί. Client: 12 θεματικές, πρόχειρο στη μνήμη της ανοικτής καρτέλας, επιβεβαίωση εξόδου, δοκιμαστική υποβολή, μικρόφωνο ανενεργό. Therapist: πλαίσιο συνεργασίας, δοκιμαστικό αίτημα και κενό έντυπο. Δεν υπάρχει πραγματική διαβίβαση, διατήρηση μετά από ανανέωση, email ή εξουσιοδότηση. Απαιτείται ασφαλής server-side αποθήκευση ανά θεραπευτική σχέση, δικαιώματα, έλεγχος υποβολής και ειδοποιήσεις χωρίς κλινικό περιεχόμενο. Μόνο εικονικά δεδομένα. Διατηρήστε τα υπάρχοντα app IDs. Εκτελέστε npm test και npm run build και ελέγξτε μόνο στη Beta. Μην ενεργοποιήσετε πραγματική φωνητική επεξεργασία πριν τον έλεγχο ιδιωτικότητας.

## v0.2.3 — Ιστορικό και πρόοδος
- Κάρτες πάνω από τις συνεδρίες, ιστορικό μόνο για τη δοκιμαστική ατομική σχέση, πρόοδος χωριστά ανά τύπο. Οι αναφορές ανοίγουν για προβολή και εκτύπωση/αποθήκευση PDF, όχι άμεσο PDF download.
- Τοπική αποθήκευση μόνο μετά από ρητή επιβεβαίωση ότι πρόκειται για εικονικά δεδομένα. Δεν είναι κατάλληλη για πραγματικά δεδομένα υγείας ή κοινές συσκευές. Διαγραφή από Τα έντυπά μου. Δεν υπάρχει συγχρονισμός μεταξύ συσκευών.
- Υπαγόρευση μέσω SpeechRecognition μόνο αν υποστηρίζεται processLocally και είναι διαθέσιμο το ελληνικό πακέτο. Καμία μετάπτωση σε cloud. Η λειτουργία πραγματικού μικροφώνου δεν επαληθεύτηκε.
- Αμετάβλητο history-schema.js.
- Απαιτήσεις κοινής υποδομής: immutable relationship_id ανά ατομική σχέση ή ομάδα, client_id από αυθεντικοποίηση, assigned therapist IDs από τον server, ρητό αίτημα ανά ομάδα, δικαιώματα ανά εγγραφή σε κάθε ανάγνωση/εγγραφή/PDF, draft ορατό μόνο στον συντάκτη, versioned draft με optimistic locking, υποβολή και outbox ειδοποιήσεων σε μία συναλλαγή με idempotency key. Ο server επιλέγει παραλήπτες, ποτέ ο browser. Καμία πρόσβαση άλλων μελών ή γραμματείας στις απαντήσεις. Email χωρίς κλινικό περιεχόμενο, σύνδεσμος που απαιτεί login και authorization. Ιδιωτικά PDF με ελληνική γραμματοσειρά. Καμία πραγματική αποστολή ή φωνητική επεξεργασία πριν από έλεγχο ιδιωτικότητας. Τοπικά δεδομένα αποκλειστικά demo, να αφαιρεθεί η τοπική αποθήκευση από production. Δεν υπάρχει υλοποιημένο backend ή πραγματική υποβολή.
- 3/3 model tests, node --check και cmp του schema πέρασαν. Vite δεν είναι εγκατεστημένο. Chromium test μπλοκαρίστηκε από ERR_BLOCKED_BY_ADMINISTRATOR στην τοπική διεύθυνση. Απαιτείται λειτουργικός έλεγχος στην Beta.

## Νέα συγκεντρωτική αναβάθμιση — 11/12/2026
Βάση: τελευταία τοπικά διαθέσιμα ZIP (Client 0.2.3 / Therapist 0.1.9), όχι τα τελικά ZIP του Developer. Ενσωματώστε με merge στη σημερινή Beta, διατηρώντας app IDs, ρυθμίσεις, scripts και τυχόν διορθώσεις του Developer. Μην αντικαταστήσετε ολόκληρο το Product. Μην αγγίξετε Secretariat ή Production.
Το history-schema.js παραμένει αμετάβλητο. Νέα καρτέλα με ενιαίο έγγραφο στο Client, χωρίς υπαγόρευση, για ιστορικά και αναφορές. Η τοπική αποθήκευση είναι μόνο με συναίνεση για εικονικά δεδομένα. Η ομαδική ρύθμιση είναι ανεξάρτητο demo μέχρι την ενοποίηση. Το Therapist εμφανίζει κενό ιστορικό σε νέα καρτέλα, δεν έχει πραγματικές υποβολές. Η επίσημη φόρμα θεραπευτή εκκρεμεί.
Στα οικονομικά: προκαθορισμένη αμοιβή, επιλογές πλήρης/καμία/μερική, φίλτρα, ανάλυση εισπράξεων και υπολογισμός demo. Δεν υπάρχουν πραγματικές αποδόσεις Unity, ούτε επιβεβαιωμένοι λοιποί κανόνες ή κοινή βάση. Απαιτείται επιβεβαίωση Vite build και Chromium Beta, καθώς η τοπική πλοήγηση μπλοκαρίστηκε από την πολιτική του browser.

## v0.2.5
Editable report display metadata for individual/group sessions, separate completion date, stored in the existing synthetic draft; session key and recipient routing remain unchanged. Submitted reports read-only. Existing tests 3/3; browser/build not run. Preserve Developer Beta fixes.

## v0.2.6 — compact pending tasks, notifications and contacts
- Based on local v0.2.5 ZIP; merge with current Fusebase Beta and preserve Developer changes/config/scripts.
- One compact scroll-limited pending panel before calendar, small inline blue action links, automatically excludes submitted items. Separate individual/group history flags. Notification bell with new count, seen vs read states, links to pending forms, sample materials and next appointment. Notifications are generated from local demo records only; no cross-user delivery or persistent read status yet.
- Contact cards grouped by distinct linked profile ID, relationship labels, phone/email, biography dialog. Both sample group co-therapists shown; actual Therapist profiles/contacts/permissions need authenticated shared backend later. No invented real contact details. Biography fixture text is synthetic; attachment retrieval from therapist profile is not implemented.
- Developer: verify responsive layout, compact pending rows, task removal after submission from new tab, group history off, notification count/read behavior, correct deep links, multiple roles/co-therapists, biography popup. Retain all previous functionality. Do not connect apps, enable real deliveries or publish Production.
- 7/7 Node tests passed; JS syntax passed; Vite unavailable locally; Chromium local URL rejected by browser policy. history-schema.js and model.js unchanged.

## v0.2.7 — compact contacts, profile, history and session exercise focus
- Equal height contact cards, uniform avatar size, optional photo property, multiple labeled phones/emails for institute, identical coordinator titles. Profiles use synthetic initials if no photo exists.
- Refreshed profile display; history only in Τα έντυπά μου; session reports in Η πρόοδός μου | Αναφορές θεραπευτικών συνεδριών per therapy. Home pending layout retained.
- Session material links navigate to an authorized exercise by stable demo ID, highlight it blue, scroll to it and expose its sample download; other previously granted items remain visible, ungranted items absent. Return to session link.
- Local demo only. No actual cross-app sync, authenticated file retrieval or server authorization. Future API must supply group IDs, profile contacts/photos, per-exercise grants, and published session references and validate all access. Existing fixture is intentionally synthetic.
- 11/11 Node tests pass (including 4 new library tests). Vite unavailable locally. Browser verification required. Preserve Developer Beta fixes. Do not change original forms, connect apps, activate sending or deploy Production.


## v0.2.8
Κάρτες βιβλιοθήκης και κοινό UI mini-course. Συνθετικά δεδομένα μόνο. Η πραγματική κοινή βάση, δικαιώματα, συγχρονισμός και ασφαλής αποθήκευση αρχείων εκκρεμούν.

## 0.2.15
Ο ενδιαφερόμενος βλέπει μόνο αρχική, βιβλιοθήκη, προφίλ και επιλογές εκδήλωσης ενδιαφέροντος· όχι θεραπευτικές συνομιλίες, έντυπα ή συνεδρίες. Μοναδικό πλαίσιο βοήθειας. Η πρόσβαση παραμένει δοκιμαστική μέχρι την πραγματική ταυτοποίηση.

### v0.2.16
Αναδιπλούμενο μενού σε κινητό, μεγαλύτεροι στόχοι αφής, περιορισμός πλάτους φορμών και διαλόγων. Δεν αλλάζουν οι άδειες ή η πηγή των δεδομένων.
