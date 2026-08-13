# Projekt: Maajagamine OÜ, üheleheline koduleht

Tegija: Veebikask OÜ. Pakett 01. Puhas HTML, CSS ja JS, majutus Vercelis.

## Kliendi andmed

- Ettevõte: Maajagamine OÜ
- Õiguslik vorm: osaühing
- Registrikood: 16016227
- KMKR number: teadmata, lisa ainult kliendi kinnitusel
- Tegevusala: maamõõdistustööd, kinnistu piirid, ehitusega seotud geodeesia
- Teenused: piiride taastamine ja kindlakstegemine, piiripunktide otsimine ja
  märkimine, kinnistu jagamine, geodeetiline alusplaan, hoone mahamärkimine,
  teostusmõõdistus ja teostusjoonised
- Piirkond: asukoht Tartu, tööd kokkuleppel üle Eesti
- Telefon: +372 5697 2618
- E-post: maajagamine@gmail.com
- Aadress: vastuvõttu ei ole, tullakse objektile
- Domeen: kinnitamata, koodis maajagamine.ee
- Tegutsenud alates: teadmata, ära leiuta
- Töötajaid: teadmata, ära leiuta
- Sihtklient: eraklient ja ehitaja
- Logo: kliendi oma, statiiv ja kiri MAAJAGAMINE Eesti kaardi taustal.
  Vektoriseeritud failiks logo-maajagamine.svg, ikoonidel ainult statiiv
- Värvid: süsi #0B1F16, pind #10291D, luuvalge #EDEBE3, hall #A9C4B4,
  mõõdistusoranž #FF7A45, mündiroheline #7FD4C1
- Klientide tagasiside: ei ole, ära leiuta

## Reeglid, mida edaspidi järgida

1. **Ära leiuta fakte.** Ei mingeid tagasisidesid, sertifikaate, garantiisid,
   hindu, aastaarve ega töömahtusid, mida klient ei ole andnud.
2. **Keel.** Kõik eesti keeles, `lang="et"`. Pikk mõttekriips U+2014 on
   keelatud, kasuta U+2013, koma või punkti. Koma ei käi rinnastavate
   sidesõnade ja, ning, või, ega ette, välja arvatud siis, kui see sulgeb
   kõrvallause.
3. **Üks h1 lehel**, tasemed ei hüppa.
4. **Semantiline HTML**, mitte div-supp.
5. **Pildid** WebP, alla 400 KB, kirjeldav failinimi ja alt-tekst, `width` ja
   `height` alati küljes, `loading="lazy"` kõigil peale hero pildi.
6. **Fondid** ainult kaustast `/fondid`, mitte Google'i serverist.
   Space Grotesk 500 ja 700, Inter 400 ja 600, Space Mono 700.
7. **Ligipääsetavus.** Kontrast vähemalt 4.5:1, nähtav fookusraam,
   `prefers-reduced-motion` lülitab kõik animatsioonid välja, puutealad
   44 x 44 px, iga väli seotud sildiga. Sisu peitmine käib ainult `html.js`
   klassi alt, ehk ilma JavaScriptita on kõik nähtav.
8. **Ei mingeid raamistikke**, jQueryt, ikoonipakette ega väliseid skripte.
9. **Iga muudatuse järel** kontrolli: JSON-LD parsib, sisemised lingid ja
   ankrud on olemas, sildid tasakaalus, kohatäiteid koodi ei jäänud.

## Käivitusreegel piltidele

Kui kaustas `pildid/algsed/` on töötlemata faile, tee pildivoog ise läbi ilma
eraldi käsuta: vähenda pikem külg 1100 kuni 1500 pikslini, salvesta WebP-na
kvaliteediga 78 kuni 82, hoia iga fail alla 400 KB, anna kirjeldav eestikeelne
failinimi ilma täpitähtedeta ja pane tulemus kausta `pildid/`. Seejärel lisa
pilt HTML-i koos alt-teksti, õigete mõõtude ja `loading="lazy"` atribuudiga
ning kanna ta ka `sitemap.xml` faili image:image plokina.

## Struktuur

`index.html` on üks pikk leht ankurmenüüga: hero (#esileht), teenused
(#teenused), tööd (#tood), kuidas töö käib (#kuidas), kontakt (#kontakt).
Lisaks `404.html`. Stiil on `stiil.css`, skript `skript.js`, mõlemad jagatud
mõlema lehe vahel. Privaatsuslehte ega analüütikat ei ole, klient ei soovinud
ning leht ise ei kogu andmeid. Korduvate küsimuste sektsioon on kliendi soovil
välja võetud, ära lisa seda tagasi ilma eraldi palveta.

Hero pildiaknas vahetuvad neli pilti iga 4,5 sekundi tagant. Loogika on
`skript.js` failis, `prefers-reduced-motion` korral automaatvahetust ei toimu.
Iga slaid kannab `data-tekst` atribuuti, millest saab allkiri.

Kujundus on läbivalt tume. Kujunduslik eripära on mõõdistuskeel: monofondis
koodid (01 / Teenused, P01 kuni P06), mõõdulindi triibud sektsioonide vahel,
kõrgusjooned ja hiirega liikuv ristik hero peal. Kui lisad uue sektsiooni,
anna talle järgmine number, sama `.pealkiri` struktuur ja pane sisuplokkidele
klass `ilmu`, siis ilmub see kerimisel nagu ülejäänud leht.

Tekst on tahtlikult lühike: teenusekirjeldus üks lause, galerii allkiri kuni
neli sõna, sammu selgitus üks lause. Ära kirjuta pikemalt.
