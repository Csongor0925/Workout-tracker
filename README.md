# Edzésnapló – React + TypeScript

## Projekt bemutatása

Az Edzésnapló egy React és TypeScript használatával készült webalkalmazás, amely különböző sportágakhoz tartozó edzések nyilvántartására, edzéstervek készítésére és személyes edzéscélok követésére szolgál.

Az alkalmazás támogatja a különböző sportágakat, például a teniszt, a futást és az edzőtermi edzéseket.

A felhasználó sportágakat, edzéssablonokat, edzéseket és célokat hozhat létre, megtekintheti a korábban rögzített adatokat, valamint statisztikák segítségével követheti az előrehaladását.

## Felhasznált technológiák

- React
- TypeScript
- Vite
- HTML és CSS
- Bootstrap
- LocalStorage

Az alkalmazás kliensoldalon működik, külön szerveroldali alkalmazást és adatbázist nem igényel.

## Fő funkciók

### 1. Sportágak kezelése

- Új sportágak hozzáadása.
- A már rögzített sportágak megtekintése.
- Az azonos nevű sportágak ismételt felvételének megakadályozása.
- Sportágak törlése, amennyiben nem tartozik hozzájuk edzéssablon.

### 2. Edzéssablonok kezelése

- Új edzéssablonok létrehozása.
- Az edzéssablonok sportágakhoz rendelése.
- A meglévő edzéssablonok megtekintése.
- Azonos nevű edzéssablon létrehozásának megakadályozása ugyanazon sportágon belül.
- Edzéssablonok törlése a kapcsolódó adatok figyelembevételével.

### 3. Edzések kezelése

- Új edzések rögzítése.
- Az edzés címének, időpontjának és időtartamának megadása.
- Sportág és edzéssablon kiválasztása.
- Az edzések célokhoz rendelése.
- Opcionális leírás megadása.
- Duplikált edzések ellenőrzése.
- Edzések törlése a kapcsolódó cél előrehaladásának módosításával.

### 4. Edzéscélok kezelése

Az alkalmazás kétféle célt támogat.

#### Gyakoriság alapú cél

A felhasználó megadja:

- A cél nevét.
- Az elérendő edzések számát.
- A tervezett heti edzésszámot.
- A kapcsolódó edzéssablont.
- Opcionális megjegyzést.

Az alkalmazás kiszámítja, hogy a megadott heti gyakoriság alapján várhatóan hány hét szükséges a cél eléréséhez.

#### Határidő alapú cél

A felhasználó megadja:

- A cél nevét.
- Az elérendő edzések számát.
- A teljesítési határidőt.
- A kapcsolódó edzéssablont.
- Opcionális megjegyzést.

Az alkalmazás kiszámítja, hogy a hátralévő idő alapján hetente hány edzést kell rögzíteni a cél teljesítéséhez.

A célok előrehaladása a hozzájuk rögzített edzések alapján változik.

A cél teljesítésekor annak státusza automatikusan módosul.

### 5. Edzéselőzmények

A felhasználó megtekintheti a korábban rögzített edzéseit.

A keresés és szűrés történhet:

- Sportág alapján.
- Edzéssablon alapján.
- Dátum alapján.
- Az edzés címében történő kereséssel.

A találatok részletes adatai külön kártyákon jelennek meg.

### 6. Célok megtekintése

A létrehozott célok megtekinthetők és szűrhetők:

- Céltípus alapján.
- Státusz alapján.
- Létrehozási dátum alapján.
- Cím alapján.

A megjelenített információk között szerepel a cél előrehaladása, teljesítési aránya, státusza és a céltípushoz kapcsolódó számított értékek.

### 7. Statisztikák

Az alkalmazás összesített statisztikákat jelenít meg, többek között:

- Rögzített sportágak száma.
- Edzéssablonok száma.
- Edzések száma.
- Már elmúlt időpontra rögzített edzések száma.
- Gyakoriság alapú célok száma.
- Határidő alapú célok száma.
- Folyamatban lévő célok száma.
- Teljesített célok száma.
- Már elmúlt időpontra rögzített edzések összesített időtartama.

### 8. Adatok törlése

A felhasználó törölheti a rögzített sportágakat, edzéssablonokat, edzéseket és célokat.

Az alkalmazás a kapcsolódó adatok ellenőrzésével akadályozza meg az egymásra hivatkozó elemek hibás törlését.

A törlés előtt megerősítést kér.

## Adatok tárolása

Az alkalmazás a böngésző LocalStorage tárhelyét használja.

A következő adatok kerülnek mentésre:

- Sportágak.
- Edzéssablonok.
- Edzések.
- Gyakoriság alapú célok.
- Határidő alapú célok.

Az adatok a böngészőben történő oldalfrissítés után is megmaradnak.

A LocalStorage használata miatt az adatok az adott böngészőhöz és webhelyeredethez kötődnek.

## Telepítés és futtatás

A projekt használatához Node.js és npm szükséges.

### 1. Függőségek telepítése

A projekt gyökérkönyvtárában futtassuk:

```bash
npm install
```

### 2. Fejlesztői szerver indítása

```bash
npm run dev
```

A terminálban megjelenő helyi címen az alkalmazás böngészőből elérhető.

### 3. Projekt buildelése

```bash
npm run build
```

A parancs a projekt konfigurációjának megfelelően elkészíti az alkalmazás buildjét.

## Projekt felépítése

A projekt főbb részei:

- `src/App.tsx` – az alkalmazás főkomponense, állapotkezelés és műveletek.
- `src/main.tsx` – a React alkalmazás belépési pontja.
- `src/components/` – az egyes funkciókat megvalósító React-komponensek.
- CSS-fájlok – a felhasználói felület megjelenésének kialakítása.
- `package.json` – projektfüggőségek és futtatási parancsok.

## Felhasználói felület

Az alkalmazás több különálló nézetből áll, amelyek között a főmenü segítségével lehet navigálni.

A megjelenítés kialakítása CSS és Bootstrap használatával történt.

A beviteli űrlapok ellenőrzik a kötelező mezőket, a találatok és statisztikák pedig áttekinthető formában jelennek meg.