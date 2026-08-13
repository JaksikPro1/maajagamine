# Maajagamine OÜ, üheleheline koduleht

Puhas HTML, CSS ja JavaScript. Raamistikke ega ehitusprotsessi ei ole.
Kaust on valmis Vercelisse tõstmiseks sellisena, nagu ta on.

## 1. Mis tuleb koodis kindlasti asendada

| Mida | Kus | Praegune väärtus |
|---|---|---|
| Domeen | `index.html`, `404.html`, `sitemap.xml`, `robots.txt` | `https://maajagamine.ee` |
| KMKR number | jalus | ei ole lisatud, lisa ainult siis, kui klient on käibemaksukohustuslane |

Domeeni vahetamiseks piisab otsi-asenda käsust kogu kausta peal:

```bash
grep -rl "maajagamine.ee" . | xargs sed -i 's|maajagamine\.ee|UUSDOMEEN.ee|g'
```

## 2. Ettevõtte andmed jaluses

Jaluses on nimi, registrikood 16016227, asukoht Tartu ning telefon ja e-post.
Sama info on ka `404.html` jaluses ja JSON-LD plokis. Kui klient muutub
käibemaksukohustuslaseks, lisa KMKR number registrikoodi rea järele.

## 2.1 Logo ja ikoonid

Kliendi logo (statiiv, kiri MAAJAGAMINE ja Eesti kaardi kontuur) on
pildifailist vektoriks tehtud, ehk see on nüüd terav igas suuruses ja kaalub
11 KB. Failid:

| Fail | Mida sisaldab | Kus kasutusel |
|---|---|---|
| `logo-maajagamine.svg` | statiiv koos kirjaga, luuvalge | päis ja 404 leht |
| `favicon.svg` | ainult statiiv tumerohelisel ruudul | brauseri sakk |
| `favicon.ico` | 32 ja 48 px logo, 16 px lihtsustatud glüüf | brauseri sakk |
| `apple-touch-icon.png` | sama, 180 px | iOS avaekraan |
| `ikoon-192.png`, `ikoon-512.png` | sama | manifest |
| `jagamispilt-maajagamine.jpg` | logo koos kaardi kontuuriga, 1200x630 | og:image |

Kaardi kontuur on jäetud ainult jagamispildile, sest päises oleks see paari
halli kriipsuna nagunii nähtamatu ja lisaks 44 KB. Logo värv on failis sees
(`fill="#EDEBE3"`). Kui tausta värv kunagi muutub, tuleb see väärtus
`logo-maajagamine.svg` failis üle kirjutada.

16 piksli peal muutuvad statiivi jalad nii peeneks, et logo läheb pudruks.
Selle jaoks on `favicon.ico` sees eraldi lihtsustatud glüüf: instrumendi kast
ja kolm paksu jalga. 32 ja 48 px kihid on päris logo.

**Kui favicon ei muutu, on see peaaegu alati brauseri vahemälu.** Ikoonid
jäävad vahemällu ka pärast Ctrl+F5 tegemist. Kontrolli inkognito-aknas või ava
`https://domeen.ee/favicon.ico` otse aadressiribalt. Faviconi linkide lõpus on
`?v=2`, mille abil saab vahemälu uuendada: pane järgmise muudatuse ajal `v=3`.

Päises on logo 64 px kõrge, kerimisel kahaneb 46 px peale. Kõrgused on
`stiil.css` reeglis `.logo-pilt`, päise kogukõrgus tuleb muutujast
`--pais-korgus`, mida kasutab ka hero ülemine polsterdus.

## 3. Pildid

Kliendi üheksa fotot on töödeldud: WebP, kirjeldavad failinimed, kõik alla
400 KB. Neli neist jooksevad hero slaidiaknas, viis on tööde galeriis.

**Hero taustapildid** (täisekraan, vahetuvad iga 5,2 sekundi tagant)

| Fail | Mõõdud |
|---|---|
| `pildid/katastripiiride-plaan-nummerdatud-piiripunktidega.webp` | 1500 x 929 |
| `pildid/kinnistu-piirimark-betoonist-rohu-sees.webp` | 1000 x 951 |
| `pildid/gnss-mootevarras-ja-metallist-piirimark-metsaservas.webp` | 1050 x 987 |
| `pildid/tahhumeeter-statiivil-ehitusplatsil-moodistamas.webp` | 1100 x 1164 |

**Galerii** (kaks piirimärgi pilti on korraga nii slaidides kui galeriis)

| Fail | Roll | Mõõdud |
|---|---|---|
| `pildid/geodeetiline-alusplaan-trassidega-teostusjoonis.webp` | laiuti üle kahe veeru | 1500 x 1103 |
| `pildid/maamootja-gnss-vastuvotjaga-tee-ehitusel.webp` | galerii | 1050 x 1348 |
| `pildid/kinnistu-piirimark-betoonist-rohu-sees.webp` | galerii | 1000 x 951 |
| `pildid/gnss-mootevarras-ja-metallist-piirimark-metsaservas.webp` | galerii | 1050 x 987 |
| `pildid/moodistusstatiiv-talvisel-objektil-varava-juures.webp` | galerii | 1050 x 1162 |
| `pildid/katastripiiride-plaan-nummerdatud-piiripunktidega.webp` | laiuti üle kahe veeru | 1500 x 929 |

**Kasutusest väljas.** Kaks faili on kaustas alles, aga lehel neid ei ole:
`maamootja-gnss-mooteseadmega-kinnistu-piiril.webp` ja
`gnss-mootevarras-hoone-nurga-juures-talvel.webp`. Kui mõni neist tagasi
tuleb, lisa ta ka `sitemap.xml` faili.

**Slaidi lisamine või vahetamine.** Iga slaid on `#taust` sees üks `<img
class="slaid">`. Esimesel peab olema `class="slaid aktiivne"` ja
`fetchpriority="high"`, ülejäänutel `loading="lazy"`. Taustapiltide `alt` on
tühi, sest need on kaunistus ja sama sisu on galeriis olemas. Atribuut
`data-tekst` on rida, mille skript hero alla kirjutab. Kriipsukesed paremal
tekivad automaatselt, nende arv tuleb slaidide arvust.

**Galeriipildi lisamine.** Kopeeri olemasoleva `<figure>` plokk, vaheta
`src`, `alt`, `width`, `height` ja allkiri. Klass `suur` teeb pildi kaks
veergu laiaks ja 16:10 kaadriks, ülejäänud kärbitakse 4:5 püstkaadrisse.
Klass `ilmu` paneb pildi kerimisel sisse hõljuma, jäta see alles. Allkiri on
lühike suurtähtsilt, mitte lause. Lisa uus fail ka `sitemap.xml` image:image
plokina.

Kui `width` ja `height` jäävad vahetamata, hüppab paigutus laadimisel.
Puuduv pilt ei näita katkist ikooni, `skript.js` asendab selle triibulise
kohatäitega, millel on puuduva faili nimi.

## 4. Vercelisse panek

1. `vercel` CLI või veebiliides, projekt on staatiline, build käsku ei ole.
2. Framework Preset: **Other**. Build Command: tühi. Output Directory: `./`
3. Domeen: lisa Verceli projektile, DNS-is juurdomeeni A-kirje nimeväli tühi
   või `@`, mitte `firma.ee`. Kui teenusepakkuja lisas oma A-kirje, kustuta
   see, muidu on kaks kirjet ja Vercel annab vea.
4. Analüütikat lehel ei ole, klient seda ei soovinud. Kui statistikat
   hiljem vaja läheb, lisa Vercel Analytics projekti seadetest ja pane
   `index.html` lõppu rida `<script src="/_vercel/insights/script.js"
   defer></script>`, lisaks luba `vercel.json` CSP reas `connect-src 'self'`.
   See lahendus on küpsisevaba, nõusolekuriba ei ole vaja.

## 5. Kontaktivormist

Lehel ei ole serveripoolset vormi. "Päringu abiline" paneb sisestatud teksti
kokku ja avab kliendi enda e-posti programmi `mailto:` lingiga. Andmeid ei
salvestata ega saadeta kolmandale poole, seetõttu ei ole vaja Resendi kontot,
API võtit ega keskkonnamuutujaid. Eraldi privaatsuslehte ei ole, sest leht ise
ei kogu ega salvesta midagi.

Kui klient tahab hiljem päris vormi, mis saadab kirja serveri kaudu, siis
läheb vaja `api/kontakt.js` faili, Resendi kontot, keskkonnamuutujaid ja ka
privaatsuslehte, sest siis hakatakse andmeid päriselt vastu võtma.
Meelespea: keskkonnamuutujad loetakse ainult käivitamisel, ehk pärast
lisamist tuleb teha uus deploy.

## 6. Kujundus ja efektid

Palett on tume "öine mets": süsi `#0B1F16`, pind `#10291D`, luuvalge tekst
`#EDEBE3`, mõõdistusoranž `#FF7A45`, mündiroheline `#7FD4C1`. Kirjad on
Space Grotesk (pealkirjad), Inter (sisu) ja Space Mono (koodid ja sildid).

Efektid, mis lehel on:

- hero taustapildid sulanduvad üksteisesse ja liiguvad aeglaselt sisse
- hero peal jooksevad katkendlikud kõrgusjooned, samuti hiirega liikuv ristik
- päis muutub kerimisel läbipaistvaks ja uduseks
- sisu ilmub kerimisel alt üles, kaardid ühekaupa
- teenusekaardil tõmbub hoveril vasakusse serva oranž joon
- galeriipilt suumib hoveril, allkiri istub gradiendi peal
- sektsioonide vahel on mõõdulindi triibud

Kõik animatsioonid on `prefers-reduced-motion` all välja lülitatud, ristik
peidetud ja sisu kohe nähtav. Ilma JavaScriptita on kogu sisu samuti nähtav,
sest peitmine käib `html.js` klassi alt.

## 6.1 Mobiili murdepunktid

Testida ma ei saa, aga CSS-is on need murdepunktid:

- kuni 767 px: menüü avaneb nupuga, kaardid ja galerii ühes veerus,
  slaidinupud liiguvad vasakusse alla
- alates 768 px: menüü püsivalt lahti, kaardid kahes veerus, galerii kolmes,
  sammud kolmes, kontakt kahes veerus
- alates 1024 px: põhikiri 18 px, teenusekaardid kolmes veerus
- alates 1440 px: sisu maksimumlaius 1320 px

Puutealad on vähemalt 44 x 44 px. Pikk e-posti aadress murdub, sest jaluses
ja kontaktis on `word-break: break-word`.

## 7. Google'i ettevõtteprofiil, juhend kliendile

Otsingus leitakse väikest maamõõtjat sagedamini kaardilt kui kodulehelt.
Profiil on tasuta ja mõjub kohalikule nähtavusele rohkem kui ükski
tehniline nipp lehe sees.

**Andmed, mis tuleb ära täita**

- Ettevõtte nimi täpselt nii, nagu see on äriregistris
- Kategooria: "Maamõõtja" või "Geodeet", lisakategooriaks "Insener"
- Teeninduspiirkond, mitte tänav, sest vastuvõttu ei ole. Baasiks Tartu,
  lisaks maakonnad, kuhu päriselt sõidad
- Telefon ja koduleht täpselt samad, mis lehel
- Tööaeg, ka siis, kui see on lihtsalt E kuni R

**Fotod, mis tasub üles laadida**

Samad, mis lehel, ja lisaks paar juurde. Kaardil töötavad kõige paremini
inimesega kaadrid ja seadmed töös. Lae üles vähemalt viis, hiljem juurde
iga paari kuu tagant.

**Arvustused**

Küsi arvustust kohe pärast töö üleandmist, mitte nädalaid hiljem. Kõige
lihtsam on saata lühike sõnum otselingiga, mille saab profiili haldusvaates.
Vasta igale arvustusele, ka lühidalt.

## 8. Mis on veel tegemata

- domeeni registreerimine kliendi nimele ja otsi-asenda punktist 1
- klientide tagasiside sektsiooni ei ole, sest tsitaate ei olnud. Kui neid
  tuleb, on kõige loomulikum koht tööde ja kuidas-käib sektsiooni vahel
- tegutsemisaastad ja töötajate arv ei ole kuskil kirjas, sest neid ei antud
- korduvate küsimuste sektsioon võeti kliendi soovil välja. Kui see hiljem
  tagasi tuleb, tasub sellele lisada ka FAQPage JSON-LD plokk, mis võib anda
  Google'is laiendatud tulemuse
