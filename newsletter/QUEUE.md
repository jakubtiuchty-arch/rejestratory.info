# Kolejka urządzeń tygodnia — newsletter dla nadleśnictw

Format: data poniedziałku (przygotowanie) → urządzenie. Wysyłka bulk: wtorek 8:30.
Wydanie budowane wg `newsletter/PLAYBOOK.md`, plik trafia do `public/newsletter/editions/RRRR-MM-DD-slug.html`,
a `public/newsletter/manifest.json` wskazuje bieżące wydanie.

| Poniedziałek | Urządzenie | Strona produktu | Status |
|---|---|---|---|
| 2026-08-04 | Posnet Pospay 2 | /produkt/posnet-pospay-2 | wysłane (bulk 05.08 8:30) |
| 2026-08-11 | Zebra EM45 | /produkt/zebra-em45 | wysłane (bulk 12.08 8:30) — 587/588 dostarczonych, 5 kliknięć |
| 2026-08-17 | Dell Pro 16 Plus | /produkt/dell-pro-16-plus | ZATWIERDZONE — zaplanowane 603 maile na 18.08 8:30 |
| 2026-08-24 | Monitory Dell Pro (P2725HE) | /produkt/dell-pro-27-plus-p2725he-usbc | ZATWIERDZONE — 602 maile zaplanowane na 25.08 8:30 |
| 2026-08-31 | Apple iPhone 17 Pro i iPad Pro | /produkt/iphone-17-pro | ZAPLANOWANE ręcznie — 603 maile na **środę 02.09 8:30**. ID w `scheduled-2026-09-02.json`. **Nie zatwierdzać testówki z poniedziałku** — wysyłka jest już w Resend, drugie zatwierdzenie wysłałoby duplikat (rezerwacja w `newsletter_sends` blokuje, ale nie ryzykować). |
| 2026-09-07 | Urządzenia wielofunkcyjne Brother (wiodący MFC-L8900CDW) | /kategoria/urzadzenia-wielofunkcyjne | ZAPLANOWANE ręcznie 04.09 (po akceptacji wersji bez cen) — 607 maili na **wtorek 08.09 8:30**, ID w `scheduled-2026-09-08.json`; pierwsza próba z 02.09 anulowana (`scheduled-2026-09-08.cancelled.json`). Rezerwacja w `newsletter_sends` blokuje poniedziałkowy przycisk — **nie zatwierdzać testówki**. |
| 2026-09-23 | **Smartfony Samsung Galaxy** (wiodący S25 FE) | /kategoria/telefony | ZAPLANOWANE ręcznie 21.09 — **614 maili na środę 23.09 8:30**, ID w `scheduled-2026-09-23.json`. Wydanie wstrzymane 13.09 wróciło po przebudowie: model tygodnia zmieniony z XCover7 na S25 FE, nowe hero (nocny las, animowane tylko świetliki), zdjęcie modelu z key visuala producenta. Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. |
| 2026-09-16 | **Laptopy HP EliteBook** (wiodący 6 G1ah 16", obok 14" ze Smart Card i stacja HP Dock G6) | /kategoria/laptopy | ZAPLANOWANE ręcznie 15.09 — **611 maili na środę 16.09 8:30**, ID w `scheduled-2026-09-16.json`. Pierwotny termin 22.09 anulowany na prośbę Jakuba (`scheduled-2026-09-22-cancel-errors.json` = 13 adresów `suppressed`, nie do anulowania i tak niewysyłanych). Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. |
| 2026-09-28 | Zebra TC58e | /produkt/zebra-tc58e | wydanie gotowe (2026-09-28-zebra-tc58e.html) |
| 2026-10-05 | Zebra ZD421c (drukarka etykiet) | /produkt/zebra-zd421c | wydanie gotowe (2026-10-05-zebra-zd421c.html) |
| 2026-10-12 | Samsung Galaxy Tab Active5 (tablet terenowy) | /produkt/samsung-galaxy-tab-active5 | wydanie gotowe (2026-10-12-samsung-tab-active5.html) |
| 2026-10-19 | **Rejestratory — zakupy przed końcem roku** (bez urządzenia tygodnia; marki Zebra, Honeywell, Samsung, Unitech, M3 Mobile; dostępność w ZUP Łódź i ZPUH Olsztyn) | /kategoria/rejestratory | ZAPLANOWANE ręcznie 16.10 — **627 maili na poniedziałek 19.10 9:00** (624 + 3 adresy dopisane 16.10), ID w `scheduled-2026-10-19.json`, plik `2026-10-20-rejestratory.html`. Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. **Nie budować w tym tygodniu nowego wydania** (CT47 przesunięty na 26.10). |
| 2026-10-26 | Honeywell CT47 (terminal terenowy, alternatywa dla Zebry) | /produkt/honeywell-ct47 | wydanie gotowe (2026-10-26-honeywell-ct47.html) |
| 2026-11-02 | Epson DS-730n (skaner dokumentowy sieciowy, do EZD) | /produkt/epson-ds730n | wydanie gotowe (2026-11-02-epson-ds730n.html) |
| 2026-11-09 | **Urządzenia wielofunkcyjne Brother — zakupy przed końcem roku** (układ jak Laptopy HP 04.11, bez urządzenia tygodnia; DCP-L5510DW, MFC-L5710DW, MFC-L6710DW, MFC-L8390CDW, MFC-L8730CDW, MFC-L8970CDW; dostępność w ZUP Łódź i ZPUH Olsztyn; wzmianka o HL-L6210DW, HL-L6410DN i DCP-B7620DW) | /kategoria/urzadzenia-wielofunkcyjne | ZAPLANOWANE ręcznie 07.11 — **630 maili na wtorek 10.11 9:00**, plik `2026-11-10-brother-koniec-roku.html`, UTM `brother-mfp-2026-11`, hero `las-brother-fala-zimy-anim.gif?v=2` (fala zimy: śnieg po lewej, liście po prawej), na dole baner Zebra EM45. ID maili w `scheduled-2026-11-10.json`. Pierwsze zaplanowanie ze starym hero anulowane 07.11 (615 anulowanych, 15 adresów na liście blokad Resend; ID w `scheduled-2026-11-10-stare-hero.json`). Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. |
| 2026-11-16 | **Nowe urządzenia w ZUP Łódź** (bez urządzenia tygodnia; Zebra TC501, Newland MT95, Datalogic Memor 17, Motorola Edge 60 Pro, iPhone 17 Pro Max, iPad Pro 11″, Logitech Rally Bar, Rally Plus i Rally Board 65; źródło: umowa ZUP Łódź NH.271.51.2026 z 02.11.2026) | /kategoria/rejestratory | ZAPLANOWANE ręcznie 14.11 — **628 maili na poniedziałek 16.11 9:00**, plik `2026-11-17-nowe-urzadzenia-zup-lodz.html` (data w nazwie robocza), UTM `nowe-zup-lodz-2026-11`, ID maili w `scheduled-2026-11-16.json`. Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. Rutyna: niczego nie budować i nie zmieniać `manifest.json`. |
| termin do ustalenia | Vertiv Liebert itON 1000 VA (UPS do serwerowni/kancelarii) | /produkt/vertin-1000 | propozycja — do akceptacji (przesunięty z 09.11 i z 16.11: w tych tygodniach Brother i nowe urządzenia ZUP Łódź) |
| 2026-11-04 | **Laptopy HP — zakupy przed końcem roku** (układ jak rejestratory 19.10, bez urządzenia tygodnia; EliteBook 6 G1ah 16″ i 6 G1a 14″, dostępność w ZUP Łódź, wzmianka o HP Dock G6, monitorach i akcesoriach HP) | /kategoria/laptopy | ZAPLANOWANE ręcznie 03.11 — **środa 04.11 9:00**, plik `2026-11-04-laptopy-hp-koniec-roku.html`, UTM `laptopy-hp-2026-11`, hero `las-laptopy-hp-mgla-anim.gif` (laptopy na omszałym kamieniu, poranna mgła i promienie słońca; wybrane z 4 próbek zamiast wachlarza, który wyglądał na wklejony). ID maili w `scheduled-2026-11-04.json`. Rezerwacja w `newsletter_sends` blokuje przycisk — **nie zatwierdzać testówki**. |
| termin do ustalenia | **Uchwyty samochodowe RAM Mounts** (zestawy do Zebra EM45, Zebra TC27, Galaxy Tab Active5, Galaxy XCover6 Pro oraz X-Grip do smartfonów) | /kategoria/uchwyty-samochodowe | PRZYGOTOWANE 21.10 — plik `2026-10-27-uchwyty-ram-mounts.html` (data w nazwie robocza), testówka wysłana Jakubowi. Strona kategorii i 5 kart produktów czekają na akceptację. Termin wysyłki ustala Jakub; `manifest.json` NIE wskazuje tego wydania. |
| 2026-11-23 | Zebra TC27 (kompaktowy rejestrator leśniczego) | /produkt/zebra-tc27 | wydanie gotowe (2026-11-23-zebra-tc27.html), niewysłane — testówka niezatwierdzona |
| 2026-11-30 | Unitech PA768 (rejestrator — alternatywa dla Zebry i Honeywella) | /produkt/unitech-pa768 | **WSTRZYMANE 30.11** — PA768 nie ma w ofercie ZUP Łódź od 12.11, a wydanie podaje cenę 3103 zł i „Zamów w ZUP Łódź”. Nie wysyłać. Manifest wskazuje wydanie z drukarką kart Magicard 300. |
| 2026-12-01 9:00 | **Drukarka kart PVC Magicard 300 Duo** (bez cen i bez terminów, linki do takma.com.pl; Zebra ZC300 odpadła 30.11 decyzją Jakuba) | takma.com.pl/produkt/magicard-300 | ZAPLANOWANE 30.11 na wt. 01.12 9:00 (temat „Drukarka kart Magicard 300 | TAKMA”); przygotowane 30.11 na polecenie Jakuba — plik `2026-12-01-magicard-300.html` (data w nazwie robocza), UTM `magicard-300-2026-12`. Hero 30.11 (druga poprawka po testówce): `magicard-las-anim.gif` (600×450, 910 kB): Magicard 300 na omszałym pniu w lesie, ujęcie 3/4 z drugiej strony niż zdjęcie zestawu (wzór: zdjęcie Jakuba z widocznym prawym bokiem), drukarka na środku kadru, w tacy czyste karty, obok dwie karty ze znakiem LP (zmniejszone w kodzie do skali); drukarka i karty nieruchome, promienie słońca i pył w smugach z kodu (pętla 4 s, 48 klatek). Pod tekstem zdjęcie zestawu `magicard-300-zestaw.jpg` na całą kolumnę w niskim kadrze (536×252): drukarka, taśma i karty w rzędzie, wygenerowane w gpt_image_2_5 21:9 ze zdjęcia producenta. Nagłówek: „Drukarka kart Magicard 300 Duo”, bez nadtytułu. Pod zdjęciem zestawu wyróżniony blok „Bezpłatny program Magicard HUB” (zwarty: pudełko `magicard-hub-box.png` 72 px, jeden akapit, bez linku „Pobierz”; pudełko i tak prowadzi do strony programu na takma.com.pl); zdanie o HUB usunięte z leadu. Blok CTA bez nagłówka i bez linii „Zestaw startowy…”, zdanie o stronie produktu 20 px. Pod kategoriami banery jak w poprzednich wydaniach: Zebra TC501 (z wydania 17.11) i Apple. W treści bez informacji o styczniu (nieoficjalne). Manifest wskazuje to wydanie, `bulkAt` wt. 01.12 9:00. |
| 2026-12-07 | M3 Mobile SL20+ (rejestrator z wbudowaną drukarką, alternatywna marka) | /produkt/m3-sl20 | wydanie gotowe (2026-12-07-m3-sl20.html) |
| 2026-12-14 | Honeywell CT40XP (kompaktowy terminal z ekranem Full HD, alternatywa w ofercie Honeywell) | /produkt/honeywell-ct40xp | wydanie gotowe (2026-12-14-honeywell-ct40xp.html) |
| 2026-12-21 | Datalogic Memor 17 (rejestrator terenowy — alternatywna marka, niedawno wprowadzona do oferty) | /produkt/datalogic-memor-17 | wydanie gotowe (2026-12-21-datalogic-memor-17.html) |
| 2026-12-28 | Zebra TC501 (rejestrator — nowość z umowy ZUP Łódź NH.271.51.2026 z 02.11.2026) | /produkt/zebra-tc501 | wydanie gotowe (2026-12-28-zebra-tc501.html) |
| 2027-01-04 | Unitech EA660 (terminal z większym ekranem 6″ FHD+ — alternatywa w ofercie Unitech) | /produkt/unitech-ea660 | propozycja — do akceptacji |
| 2027-01-11 | Honeywell CT32 (rejestrator terenowy — alternatywna marka w ofercie Honeywell) | /produkt/honeywell-ct32 | propozycja — do akceptacji |
| 2027-01-18 | Newland MT95 Kambur Pro III (rejestrator leśniczego ze skanerem, bateria 5100 mAh hot-swap, 6/64 GB — alternatywna marka, wymieniony jako powiązany produkt na karcie Zebra TC501) | /produkt/newland-mt95 | propozycja — do akceptacji |
| 2027-01-25 | Honeywell EDA52 (kompaktowy terminal do codziennych zadań, 5,5″ HD, 4/64 GB, IP67 — tańsza alternatywa w ofercie Honeywell) | /produkt/honeywell-eda52 | propozycja — do akceptacji |

Kolejne pozycje dopisuje Jakub albo Claude — utrzymywać minimum 3 tygodnie zapasu.

## Problemy

- **2026-12-28** — wydanie Zebra TC501 zbudowane na bazie Datalogic Memor 17 (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"), z jednym odstępstwem od standardu: w `public/`
  istnieją tylko **dwa** zdjęcia produktu (`tc501_1.png`, `tc501_2.png`, 800×1200) — galeria pokazuje
  dwa zdjęcia obok siebie zamiast czterech. Przeskalowałem je (Python/PIL, maks. 800 px) do
  `public/newsletter/tc501_1.png` i `tc501_2.png` (533×800 każde). Hero zostawiłem jako istniejący
  plik `las-em45-anim.gif` (leśniczy z rejestratorem w terenie — tematycznie pasuje do TC501),
  bez zmiany alt-textu, zgodnie z precedensem z poprzednich wydań. Specyfikacja (7 wierszy) wzięta
  wprost z karty produktu (`app/produkt/zebra-tc501/page.tsx`); zamiast wiersza „Sieć" wybrałem
  „Czujnik ToF" — to główna, unikalna cecha tego modelu (karta ją wymienia jako jeden z czterech
  highlightów), istotniejsza niż standardowe parametry łączności. Cena: w repo nie ma wpisu dla tego
  slugu w `data/oferty-skladnicy.ts`, ale w `formularze-zrodla/zup-lodz-umowa-NH.271.51.2026.json`
  jest realna cena z umowy ZUP Łódź NH.271.51.2026 („cenyZup": 8758 zł netto za samo urządzenie,
  „W zestawie" z kartą produktu potwierdza, że bateria 5000 mAh, ładowarka sieciowa, ładowarka
  samochodowa, dodatkowa karta pamięci i gwarancja 24 miesiące są już wliczone) — użyłem jej wprost,
  analogicznie do wydań opartych na realnych ofertach ZUP Łódź spoza `oferty-skladnicy.ts` (np.
  CT40XP, PA768). CTA prowadzi do `https://zup.lodz.lasy.gov.pl/rejestratory`, tak jak w wydaniu
  CT40XP, bo TC501 to też pozycja z tej samej umowy. Do tile „z poprzedniego wydania" (Datalogic
  Memor 17) dorobiłem miniaturę `memor17_small.png` (kwadratowy wycinek 60×60 z istniejącego zdjęcia
  produktu, nie nowa grafika); opis tile bez ceny, bo Memor 17 miał wariant „Wycena indywidualna"
  (ten sam precedens co tile Unitech PA768 w wydaniu M3 SL20 07.12). Uwaga: pliki
  `zebra-tc501-kafel.png` i `tc501-banner.jpg` w `public/newsletter/` pochodzą z wcześniejszego
  wydania „Nowe urządzenia w ZUP Łódź" (17.11, commit „baner ToF…") i są w innym formacie (kafel
  140×150 do siatki wielu urządzeń, baner 280×250 do bocznej kolumny) — nie nadawały się do
  standardowej galerii tego wydania, więc zbudowałem nowe zdjęcia galerii z `tc501_1.png`/`tc501_2.png`
  zamiast nich. W kolejce zostały tylko 2 przyszłe pozycje z datą (Unitech EA660 04.01.2027,
  Honeywell CT32 11.01.2027), więc dopisałem dwie propozycje na zapas: Newland MT95 Kambur Pro III
  (18.01.2027, wymieniony jako powiązany produkt na samej karcie TC501) i Honeywell EDA52
  (25.01.2027) — obie mają karty produktu w repo, dane do wydań jeszcze nie zweryfikowane szczegółowo.
- **2026-12-21** — wydanie Datalogic Memor 17 zbudowane na bazie Honeywell CT40XP (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"), z dwoma odstępstwami od standardu wynikającymi z
  materiałów dostępnych w repo (nie zmyślałem, pracowałem z tym, co jest): w `public/` istnieje tylko
  **jedno** zdjęcie produktu (`memor17_1.png`, 800×1200) — galeria pokazuje jedno zdjęcie zamiast
  czterech, tak jak w poprzednich wydaniach z ograniczonym materiałem. Przeskalowałem je (Python/PIL,
  maks. 800 px) do `public/newsletter/memor17_1.png` (533×800). Cena: w repo nie ma wpisu dla tego
  slugu w `data/oferty-skladnicy.ts`, karta produktu (`app/produkt/datalogic-memor-17/page.tsx`) nie
  podaje ceny, i w `oferty-zrodla/` nie ma żadnego druku zamówienia dla Memor 17 — użyłem wariantu
  „Wycena indywidualna" (jak w wydaniach Apple), przeniesionego na zielony motyw standardowego
  wydania, z CTA „Zapytaj o wycenę" prowadzącym na maila takma@takma.com.pl. Hero zostawiłem jako
  istniejący plik `las-em45-anim.gif` (leśniczy z rejestratorem w terenie — tematycznie pasuje do
  Memor 17), podmieniłem tylko alt-text, zgodnie z precedensem z poprzednich wydań. Specyfikacja
  (7 wierszy) wzięta wprost z karty produktu. Do tile „z poprzedniego wydania" (Honeywell CT40XP)
  dorobiłem miniaturę `ct40xp_small.png` (przycięcie do kwadratu 60×60 z istniejącego zdjęcia produktu,
  nie nowa grafika). Baner „Rejestrator leśniczego" zostawiłem jako Zebra EM45 (ten sam co w bazie
  layoutu). W kolejce są 3 przyszłe pozycje z datą (Zebra TC501 28.12, Unitech EA660 04.01.2027,
  Honeywell CT32 11.01.2027) — zapas zachowany, nie dopisywałem nowych propozycji. Uwaga: w
  `public/newsletter/` istnieje już plik `datalogic-memor-17-kafel.png` (420×450) — pochodzi z
  wcześniejszego przygotowania wydania Zebra TC501 (commit „baner ToF…") i jest przeznaczony na tile
  „z poprzedniego wydania" w przyszłotygodniowym wydaniu TC501, nie na dzisiejszą galerię — nie
  użyłem go tutaj.
- **2026-12-14** — wydanie Honeywell CT40XP zbudowane na bazie M3 Mobile SL20+ (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"; nowszy plik w `editions/`, `2026-12-01-magicard-300.html`,
  ma inny układ bez galerii/specyfikacji/ceny, więc nie nadawał się na bazę layoutu, zgodnie z
  precedensem z poprzednich przebiegów), z jednym odstępstwem od standardu wynikającym z materiałów
  dostępnych w repo (nie zmyślałem, pracowałem z tym, co jest): w `public/` istnieje tylko **jedno**
  zdjęcie produktu (`ct40xp_1.png`, 800×1200) — galeria pokazuje jedno zdjęcie zamiast czterech, tak jak
  w poprzednich wydaniach z ograniczonym materiałem. Przeskalowałem je (Python/PIL, maks. 800 px) do
  `public/newsletter/ct40xp_1.png` (533×800). Hero zostawiłem jako istniejący plik `las-em45-anim.gif`
  (leśniczy z rejestratorem w terenie — tematycznie pasuje do terminala), bez zmiany alt-textu (ogólny
  opis pasuje do każdego rejestratora, jak w poprzednich wydaniach). Specyfikacja (7 wierszy) wzięta
  wprost z karty produktu (`app/produkt/honeywell-ct40xp/page.tsx`); pole „Skaner" uzupełniłem opisem
  „kody 1D i 2D, klawisze skanowania po bokach obudowy" na podstawie treści karty (sekcja „why") oraz
  druku zamówienia ZUP Łódź, bo karta nie podaje konkretnego modelu modułu skanującego. Cena: w repo
  nie ma wpisu dla tego slugu w `data/oferty-skladnicy.ts`, ale w `oferty-zrodla/Oferta na Rejestrator
  Honeywell CT40XP_23.03.2026.docx` jest aktualny (od 21.03.2026, „do odwołania") druk zamówienia ZUP
  Łódź z ceną pakietową 5575 zł netto za urządzenie z dodatkową kartą micro SD 64 GB oraz ładowarką
  sieciową i samochodową w zestawie — użyłem jej wprost (analogicznie do poprzednich wydań opartych na
  realnych ofertach ZUP Łódź spoza `oferty-skladnicy.ts`, np. PA768 30.11), a nie wariantu „Wycena
  indywidualna". Do tile „z poprzedniego wydania" (M3 Mobile SL20+) dorobiłem miniaturę `sl20_small.png`
  (przycięcie do kwadratu 60×60 z istniejącego zdjęcia produktu, nie nowa grafika). W kolejce zostały
  tylko 2 przyszłe pozycje z datą (Datalogic Memor 17 21.12, Zebra TC501 28.12), więc dopisałem dwie
  propozycje na zapas: Unitech EA660 (04.01.2027) i Honeywell CT32 (11.01.2027) — obie mają karty
  produktu w repo, dane do wydań jeszcze nie zweryfikowane szczegółowo.
- **2026-09-14** — wpis nieaktualny: wstrzymane wydanie Samsunga zostało przebudowane
  i zaplanowane na środę 23.09. Manifest wskazuje już to wydanie.
- **2026-09-21** — w tabeli nie ma wiersza z dzisiejszą datą (poniedziałek). Wiersz HP
  EliteBook jest datowany na 2026-09-16 (środa, wyjątkowo — zastąpił wstrzymanego Samsunga
  i poszedł ręcznie na 16.09), a kolejny wiersz to dopiero 2026-09-28 (Zebra TC58e), którego
  własna notatka mówi wprost: „przesunięty z 14.09, potem z 21.09" — czyli slot na dzisiejszy
  poniedziałek był już świadomie opróżniony przez wcześniejsze przesunięcie. Nie ma więc
  urządzenia przypisanego na 21.09 ani gotowego pliku wydania w `public/newsletter/editions/`.
  Zgodnie z zasadą „nie budować na ślepo" nic nie tworzę w tym przebiegu — `manifest.json`
  zostaje bez zmian (nadal wskazuje `2026-09-16-laptopy-hp.html`). Jakub: proszę o decyzję —
  albo przywrócić Zebrę TC58e na 21.09 (i przesunąć kolejne wiersze o tydzień), albo
  potwierdzić, że tydzień 21.09 celowo zostaje bez wydania.
- **2026-09-28** — wydanie Zebra TC58e zbudowane, ale ze dwoma odstępstwami od standardu,
  wynikającymi z ograniczonych materiałów w repo (nie zmyślałem, tylko pracowałem z tym, co jest):
  w `public/` i w źródłowej ofercie (`oferty-zrodla/...TC58E_03.2026.docx`) istnieje tylko
  **jedno** zdjęcie produktu (`tc58_1.png`) — galeria w wydaniu pokazuje więc jedno zdjęcie
  zamiast czterech. Hero zostawiłem jako istniejący, pasujący tematycznie plik
  `las-em45-anim.gif` (leśniczy z rejestratorem w terenie) zamiast tworzyć nową animację —
  zgodnie z poleceniem z tego przebiegu, żeby hero GIF zostawić bez zmian; podmieniłem tylko
  alt-text, żeby nie sugerował błędnie modelu EM45. Cena: w repo jest realna oferta ZUP Łódź
  (`data/oferty-skladnicy.ts`, 3691 zł netto za urządzenie + akcesoria) — nie użyłem wariantu
  „wycena indywidualna", bo dane były dostępne.
- **2026-10-05** — wydanie Zebra ZD421c zbudowane na bazie TC58e, z dwoma odstępstwami
  wynikającymi z materiałów dostępnych w repo (nie zmyślałem, pracowałem z tym, co jest):
  w `public/` istnieje tylko **jedno** zdjęcie produktu (`zd421c_1.png`, 800×800) — galeria
  pokazuje jedno zdjęcie zamiast czterech, tak jak w wydaniu TC58e. Hero zostawiłem jako
  istniejący plik `kancelaria-brother-anim.gif` (scena biurowa/kancelaryjna, tematycznie
  bliższa drukarce etykiet do EZD niż leśne hero z poprzednich wydań) — podmieniłem tylko
  alt-text, bez tworzenia nowej animacji, zgodnie z precedensem z 28.09. Cena: w repo jest
  realna oferta ZUP Łódź (`data/oferty-skladnicy.ts`, 1552 zł netto za samą drukarkę, bez
  modułów dodatkowych) — użyta wprost, bez wariantu „wycena indywidualna". Do tile „z poprzedniego
  wydania" dorobiłem miniaturę `tc58e_small.png` (zmiana rozmiaru istniejącego zdjęcia produktu,
  nie nowa grafika).
- **2026-10-12** — wydanie Samsung Galaxy Tab Active5 zbudowane na bazie ZD421c, z jednym
  odstępstwem od standardu: w `public/products/` istnieją tylko **trzy** zdjęcia produktu
  (`tab-active5-1/2/3.webp`, 900×900, wszystkie w formacie przód+tył pod różnym kątem) — galeria
  pokazuje trzy zdjęcia zamiast czterech. Przekonwertowałem je do PNG 800×800 (`convert`/ImageMagick,
  PIL niedostępny w środowisku) do `public/newsletter/tab-active5_1/2/3.png`. Hero zostawiłem jako
  istniejący plik `las-em45-anim.gif` (leśniczy z urządzeniem w terenie — tematycznie pasuje do
  tabletu terenowego), podmieniłem tylko alt-text, zgodnie z precedensem z 28.09 i 05.10. Cena:
  w repo jest realna oferta ZUP Łódź (`data/oferty-skladnicy.ts`, 2119 zł netto z ładowarką
  sieciową w zestawie) — użyta wprost. Do tile „z poprzedniego wydania" (Zebra ZD421c) dorobiłem
  miniaturę `zd421c_small.png` (zmiana rozmiaru istniejącego zdjęcia produktu, nie nowa grafika).
  Uwaga: wiersz na 12.10 w tabeli miał status „propozycja — do akceptacji" (dopisany przy
  poprzednim przebiegu jako zapas kolejki) — zbudowałem wydanie zgodnie z poleceniem z tego
  przebiegu („znajdź wiersz z dzisiejszą datą — to urządzenie tygodnia"); gdyby Jakub chciał
  inne urządzenie na ten tydzień, proszę o korektę przed akceptacją testówki w poniedziałek.
- **2026-10-26** — wydanie Honeywell CT47 zbudowane na bazie Samsung Galaxy Tab Active5
  (ostatnie wydanie w standardowym formacie „urządzenie tygodnia"; nowszy plik w `editions/`,
  `2026-10-27-uchwyty-ram-mounts.html`, ma inny układ — bez galerii/specyfikacji/ceny — bo to
  wydanie bez jednego urządzenia, więc nie nadawał się na bazę layoutu), z jednym odstępstwem
  od standardu: w `public/` istnieje tylko **jedno** zdjęcie produktu (`ct47_1.png`, 800×1200) —
  galeria pokazuje jedno zdjęcie zamiast czterech, tak jak w wydaniach TC58e, ZD421c i Tab
  Active5. Przeskalowałem je (`convert`/ImageMagick, maks. 800 px) do
  `public/newsletter/honeywell-ct47_1.png` (533×800). Hero zostawiłem jako istniejący plik
  `las-em45-anim.gif` (leśniczy z urządzeniem terenowym — tematycznie pasuje do terminala),
  podmieniłem tylko alt-text, zgodnie z precedensem z 28.09, 05.10 i 12.10. Specyfikacja (7 wierszy)
  i cena wzięte wprost z karty produktu (`app/produkt/honeywell-ct47/page.tsx`) i z realnej oferty
  ZUP Łódź (`data/oferty-skladnicy.ts`, 5232 zł netto z dodatkową kartą micro SD 64 GB oraz
  ładowarką sieciową i samochodową w zestawie) — nie użyłem wariantu „wycena indywidualna".
  Do tile „z poprzedniego wydania" (Samsung Galaxy Tab Active5) dorobiłem miniaturę
  `tab-active5_small.png` (zmiana rozmiaru istniejącego zdjęcia produktu, nie nowa grafika).
  Wiersz na 26.10 miał status „propozycja — do akceptacji (przesunięty z 19.10)" — zbudowałem
  zgodnie z poleceniem z tego przebiegu; gdyby Jakub chciał inne urządzenie na ten tydzień,
  proszę o korektę przed akceptacją testówki. W kolejce zostały tylko 2 przyszłe pozycje z datą
  (Epson DS730n 02.11, Vertiv UPS 09.11), więc dopisałem trzy kolejne propozycje z zapasu
  3 tygodni: Zebra TC27 (16.11), Unitech PA768 (23.11), M3 Mobile SL20+ (30.11) — wszystkie mają
  karty produktu w repo, dane do wydań jeszcze nie zweryfikowane szczegółowo.
- **2026-11-02** — wydanie Epson DS-730n zbudowane na bazie Honeywell CT47 (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"), z jednym odstępstwem od standardu: w `public/`
  istnieje tylko **jedno** zdjęcie produktu (`ds730_1.png`, 800×800) — galeria pokazuje jedno
  zdjęcie zamiast czterech, tak jak w poprzednich wydaniach z ograniczonym materiałem (TC58e,
  ZD421c, Tab Active5, CT47). Zdjęcie już miało ≤800 px, skopiowane bez przeskalowania do
  `public/newsletter/epson-ds730n_1.png`. Hero zmieniony na istniejący plik
  `kancelaria-brother-anim.gif` (scena biurowa/kancelaryjna — tematycznie bliższa sieciowemu
  skanerowi dokumentów do EZD niż leśne hero użyte w CT47), podmieniony tylko alt-text, bez
  bump'owania wersji (ten sam plik już był używany w wydaniu ZD421c z 05.10). Specyfikacja
  (7 wierszy) wzięta wprost z karty produktu (`app/produkt/epson-ds730n/page.tsx`). Cena: w repo
  jest realna oferta ZUP Łódź (`data/oferty-skladnicy.ts`, slug `epson-ds730n`, 2247 zł netto za
  „skaner biurowy z podajnikiem arkuszy", bez dodatków) — użyta wprost, nie wariant „wycena
  indywidualna". Do tile „z poprzedniego wydania" (Honeywell CT47) dorobiłem miniaturę
  `honeywell-ct47_small.png` (zmiana rozmiaru istniejącego zdjęcia produktu, nie nowa grafika).
  W kolejce zostały 4 przyszłe pozycje z datą (Vertiv UPS 09.11, Zebra TC27 16.11, Unitech PA768
  23.11, M3 Mobile SL20+ 30.11) — zapas 3+ tygodni zachowany, nie dopisywałem nowych propozycji.
- **2026-11-23** — wydanie Zebra TC27 zbudowane na bazie Epson DS-730n (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"; nowsze pliki w `editions/` — HP koniec roku 04.11,
  Brother koniec roku 10.11, ZUP Łódź nowe urządzenia 17.11 — mają inny układ, bez jednego
  urządzenia tygodnia, więc nie nadawały się na bazę layoutu, zgodnie z precedensem z 26.10),
  z jednym odstępstwem od standardu: w `public/` istnieje tylko **jedno** zdjęcie produktu
  (`tc27_1.png`, 800×1200) — galeria pokazuje jedno zdjęcie zamiast czterech, tak jak w
  poprzednich wydaniach z ograniczonym materiałem. Przeskalowałem je (ImageMagick `convert`,
  maks. 800 px) do `public/newsletter/tc27_1.png` (533×800). Hero zostawiłem jako istniejący
  plik `las-em45-anim.gif` (leśniczy z rejestratorem w terenie — tematycznie pasuje do TC27),
  podmieniłem tylko alt-text. W wierszu kolejki na 23.11 widniał dopisek „z klawiaturą
  numeryczną" — karta produktu (`app/produkt/zebra-tc27/page.tsx`) nie potwierdza tej cechy,
  więc nie użyłem jej w treści wydania ani w opisie wiersza kolejki (zgodnie z zasadą „niczego
  nie zmyślam"; jeśli to prawda, proszę o potwierdzenie, żeby dodać w kolejnym wydaniu). Specyfikacja
  (7 wierszy) wzięta wprost z karty produktu. Cena: w repo jest realna oferta ZUP Łódź
  (`data/oferty-skladnicy.ts`, 2873 zł netto z dodatkową kartą micro SD 64 GB oraz ładowarką
  sieciową i samochodową w zestawie) — użyta wprost. Do tile „z poprzedniego wydania" (Epson
  DS-730n, ostatnie standardowe wydanie przed serią wydań bez urządzenia tygodnia) dorobiłem
  miniaturę `epson-ds730n_small.png` (zmiana rozmiaru istniejącego zdjęcia produktu, nie nowa
  grafika). W kolejce zostały tylko 2 przyszłe pozycje z datą (Unitech PA768 30.11, M3 Mobile
  SL20+ 07.12), więc dopisałem jedną propozycję na zapas: Honeywell CT40XP (14.12).
- **2026-11-30** — wydanie Unitech PA768 zbudowane na bazie Zebra TC27 (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"), z dwoma odstępstwami od standardu wynikającymi
  z materiałów dostępnych w repo (nie zmyślałem, pracowałem z tym, co jest): w `public/` istnieje
  tylko **jedno** zdjęcie produktu (`pa768_1.png`, 800×1200) — galeria pokazuje jedno zdjęcie
  zamiast czterech, tak jak w poprzednich wydaniach z ograniczonym materiałem. Przeskalowałem je
  (ImageMagick `convert`, maks. 800 px) do `public/newsletter/pa768_1.png` (533×800). Cena:
  karta produktu (`app/produkt/unitech-pa768/page.tsx`) nie ma pola ceny i w `data/oferty-skladnicy.ts`
  nie ma wpisu dla tego slugu (na żywej stronie produkt obecnie nie pokazuje sekcji z ceną) — ale
  w repo istnieje realny druk zamówienia ZUP Łódź (`oferty-zrodla/Oferta na Rejestrator
  UnitechPA768_03.2026.docx`, aktualny od 10.03.2026), z ceną pakietową 3103 zł netto za
  urządzenie z dodatkową kartą micro SD 64 GB, ładowarką sieciową i samochodową oraz dostawą
  i serwisem TAKMA. Użyłem tej ceny wprost (analogicznie do poprzednich wydań, które też korzystały
  z realnych ofert ZUP Łódź spoza samej karty produktu), a nie wariantu „Wycena indywidualna" —
  jeśli Jakub uważa, że przy braku wpisu w `oferty-skladnicy.ts` powinien to być wariant „Wycena
  indywidualna", proszę o korektę przed akceptacją testówki w poniedziałek. Hero zostawiłem jako
  istniejący plik `las-em45-anim.gif` (leśniczy z urządzeniem terenowym — tematycznie pasuje do
  terminala), podmieniłem tylko alt-text, zgodnie z precedensem z poprzednich wydań. Specyfikacja
  (7 wierszy) wzięta wprost z karty produktu. Do tile „z poprzedniego wydania" (Zebra TC27)
  dorobiłem miniaturę `tc27_small.png` (przycięcie do kwadratu 60×60 z istniejącego zdjęcia
  produktu, nie nowa grafika). W kolejce zostały tylko 2 przyszłe pozycje z datą (M3 Mobile SL20+
  07.12, Honeywell CT40XP 14.12), więc dopisałem dwie propozycje na zapas: Datalogic Memor 17
  (21.12) i Zebra TC501 (28.12) — obie mają karty produktu w repo, dane do wydań jeszcze nie
  zweryfikowane szczegółowo.
- **2026-12-07** — wydanie M3 Mobile SL20+ zbudowane na bazie Unitech PA768 (ostatnie wydanie w
  standardowym formacie „urządzenie tygodnia"; nowszy plik w `editions/`, `2026-12-01-magicard-300.html`,
  ma inny układ — bez galerii/specyfikacji/ceny, bo to wydanie jednej drukarki kart bez cennika —
  więc nie nadawał się na bazę layoutu, zgodnie z precedensem z poprzednich przebiegów), z jednym
  odstępstwem od standardu wynikającym z materiałów dostępnych w repo (nie zmyślałem, pracowałem
  z tym, co jest): w `public/` istnieje tylko jedno zdjęcie produktu (`sl20_1.png`, 800×1200) —
  galeria pokazuje jedno zdjęcie zamiast czterech, tak jak w poprzednich wydaniach z ograniczonym
  materiałem. Przeskalowałem je (ImageMagick `convert`, maks. 800 px) do
  `public/newsletter/sl20_1.png` (533×800). Hero zostawiłem jako istniejący plik
  `las-em45-anim.gif` (leśniczy z urządzeniem terenowym — tematycznie pasuje do terminala),
  bez zmiany alt-textu (ogólny opis pasuje do każdego rejestratora, tak jak w wydaniu PA768).
  Specyfikacja (7 wierszy) wzięta wprost z karty produktu (`app/produkt/m3-sl20/page.tsx`) — karta
  ma notatkę, że zdjęcie przedstawia model SL20 (bez plusa), ale obudowa i wymiary są identyczne
  jak w SL20+, więc użyłem zdjęcia bez zastrzeżeń w treści. Cena: w repo jest realna oferta ZUP
  Łódź (`data/oferty-skladnicy.ts`, slug `m3-sl20`, 2113 zł netto za urządzenie z dodatkową kartą
  micro SD 64 GB oraz ładowarką sieciową i samochodową w zestawie, oferta aktywna od 01.09.2026
  bez daty końcowej) — użyta wprost, bez wariantu „Wycena indywidualna". Do tile „z poprzedniego
  wydania" (Unitech PA768, ostatnie standardowe wydanie przed Magicardem) dorobiłem miniaturę
  `pa768_small.png` (przycięcie do kwadratu 60×60 z istniejącego zdjęcia produktu, nie nowa
  grafika); treść kafla nie wspomina ceny PA768, bo ta oferta jest wstrzymana od 30.11 — kafel
  pełni tylko funkcję odnośnika do poprzedniego urządzenia tygodnia, jak w poprzednich wydaniach.
  Baner „Rejestrator leśniczego" zostawiłem jako Zebra EM45 (ten sam co w wydaniu PA768, baza
  layoutu). W kolejce zostały 3 przyszłe pozycje z datą (Honeywell CT40XP 14.12, Datalogic
  Memor 17 21.12, Zebra TC501 28.12) — zapas 3 tygodni zachowany, nie dopisywałem nowych
  propozycji.
