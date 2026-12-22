'use client'

import ProductPage, { type ProductData } from '@/components/product/ProductPage'
import { ICON } from '@/components/product/icons'

const WDROZENIE_DOKUMENTY = {
  heading: 'Dokumenty do fiskalizacji',
  subheading: 'Umowa z Planet Pay i zgłoszenie do Urzędu Skarbowego',
  intro:
    'Po otrzymaniu zamówienia przesyłamy szczegółowy wykaz dokumentów wymaganych do zgłoszenia urządzenia do urzędu skarbowego oraz do umowy z Planet Pay, operatorem płatności kartą i BLIK-iem. Umowę z Planet Pay podpisuje się zdalnie, a płatności uruchamiane są elektronicznie. Poniżej wykaz pozycji, które warto przygotować z wyprzedzeniem.',
  items: [
    'Dane nadleśnictwa — NIP, REGON, pełna nazwa',
    'Adres miejsca instalacji urządzenia',
    'Nazwy i adresy leśnictw',
    'Numer rachunku bankowego, na który Planet Pay przekaże wpływy z płatności kartą i BLIK-iem',
    'Dane osoby upoważnionej do podpisania umowy z Planet Pay',
    'Skan paragonu dotychczasowych urządzeń fiskalnych, jeśli takie są w użyciu',
    'Numer telefonu kontaktowego',
  ],
  footer:
    'Wypełnienie dokumentów, fiskalizację oraz zawarcie umowy z Planet Pay realizujemy wspólnie z Państwem, na każdym etapie postępowania.',
}

const data: ProductData = {
  slug: 'posnet-pospay-2',
  name: 'Posnet Pospay 2',
  category: 'Urządzenia fiskalne',
  categoryHref: '/kategoria/urzadzenia-fiskalne',
  images: ['/pospay_1.png', '/pospay_2.png', '/pospay_3.png', '/pospay_4.png'],
  inquiry: {
    description: 'Kasa fiskalna online z drukarką i terminalem płatniczym',
    specifications:
      'Ekran 4,5″ · terminal płatniczy (karta, BLIK) · akumulator 6800 mAh · GSM i Wi-Fi · zgodny z Leśnik+ · gwarancja 24 miesiące',
  },
  whyNavLabel: 'Dlaczego Pospay 2',
  whyHeading: 'Zastosowanie w nadleśnictwie',
  whyLabel: 'Sprzedaż drewna i usług',
  specGroups: [
    {
      title: 'Urządzenie',
      rows: [
        { k: 'Wersja', v: 'ONLINE' },
        { k: 'Pamięć chroniona', v: 'karta micro SDHC 4 GB' },
        { k: 'Komunikacja z CRK', v: 'modem GSM, Wi-Fi' },
        { k: 'Wymiary', v: '15,2 × 8 × 8,1 cm' },
        { k: 'Waga', v: '~0,6 kg z papierem' },
      ],
    },
    {
      title: 'Mechanizm drukujący',
      rows: [
        { k: 'Typ mechanizmu', v: 'termiczny „drop in”' },
        { k: 'Znaków w wierszu', v: 'do 40' },
        { k: 'Szerokość papieru', v: '57 mm' },
        { k: 'Długość rolki', v: '14 m' },
      ],
    },
    {
      title: 'Wyświetlacze',
      rows: [
        { k: 'Operatora', v: '4,5″, 1280 × 720 pikseli' },
        { k: 'Klienta', v: 'LCD 2 × 16 znaków' },
      ],
    },
    {
      title: 'Zasilanie',
      rows: [
        { k: 'Zasilacz', v: 'zewnętrzny, 5 V / 4 A' },
        { k: 'Akumulator drukarki', v: 'Li-ion 6800 mAh' },
        { k: 'Akumulator terminala', v: 'Li-ion 2500 mAh' },
      ],
    },
    {
      title: 'Bazy danych',
      rows: [
        { k: 'Stawki VAT', v: '7 (A…G)' },
        { k: 'Liczba PLU', v: '4000 w aplikacji kasowej, 100 000 w drukarkowej' },
        { k: 'Długość nazwy towaru', v: '80 znaków' },
        { k: 'Kasjerzy', v: '200' },
        { k: 'Formy płatności', v: '16' },
        { k: 'Grupy towarowe', v: '32' },
      ],
    },
  ],
  why: [
    {
      icon: ICON.karta,
      title: 'Kasa, drukarka i terminal w jednej obudowie',
      body:
        'Leśniczy wystawia paragon, drukuje go i przyjmuje płatność kartą lub BLIK-iem na jednym urządzeniu. Nie jest wymagana odrębna drukarka ani osobny terminal płatniczy wraz z dodatkowym zasilaniem i okablowaniem.',
    },
    {
      icon: ICON.integracja,
      title: 'Współpraca z systemem Leśnik+',
      body:
        'Urządzenie jest zgodne z systemem stosowanym w nadleśnictwach, dzięki czemu dane sprzedaży z rejestratora są przenoszone na paragon bez ręcznego wprowadzania pozycji.',
    },
    {
      icon: ICON.chmura,
      title: 'Automatyczna transmisja danych do CRK',
      body:
        'Modem GSM oraz łączność Wi-Fi przekazują dane o transakcjach do Centralnego Repozytorium Kas automatycznie. Obowiązek raportowy realizowany jest bez udziału obsługi.',
    },
    {
      icon: ICON.paragon,
      title: 'Wymiana rolki bez przewlekania papieru',
      body:
        'Mechanizm typu „drop in” przyjmuje rolkę o szerokości 57 mm bez przewlekania. Wymiana nie wymaga przeszkolenia i możliwa jest w trakcie sprzedaży, również w kancelarii leśnictwa.',
    },
  ],
  signature: [
    {
      icon: ICON.wsparcie5,
      title: 'Gwarancja 24 miesiące na urządzenie',
      body:
        'Dla nadleśnictw obowiązuje gwarancja 24 miesięcy na kasę fiskalną, wobec 12 miesięcy w standardzie producenta. Warunki gwarancji na terminal płatniczy pozostają bez zmian — terminal objęty jest dożywotnią gwarancją w ramach abonamentu.',
      tone: 'akcent',
    },
  ],
  pricing: {
    heading: 'Cennik i prowizje',
    main: { k: 'Zakup urządzenia', v: '1 899 zł', unit: 'netto' },
    rows: [
      { k: 'Abonament za terminal', v: '39 zł netto / mies.' },
      { k: 'Opłata autoryzacyjna i raportowanie do KAS', v: '0 zł' },
    ],
    // stawki Planet Pay dla Pospay 2: planetpay.pl/rozwiazania-fiskalne-pospay i posnet.com.pl, sprawdzone 20.11.2026
    commissionsLabel: 'Prowizja Planet Pay od transakcji',
    commissions: [
      { label: 'Karty krajowe', value: '0,79 %', fee: '+ 0,09 zł' },
      { label: 'BLIK zbliżeniowy', value: '0,79 %', fee: '+ 0,09 zł' },
      { label: 'BLIK kodem', value: '0,54 %', fee: '+ 0,09 zł' },
      { label: 'Karty zagraniczne', value: '1,79 %' },
    ],
    commissionsExplain:
      '„+ 0,09 zł” to stała opłata 9 groszy za każdą transakcję, doliczana do części procentowej. Przykład: przy płatności kartą na 500 zł prowizja wynosi 0,79 % z 500 zł, czyli 3,95 zł, plus 0,09 zł — razem 4,04 zł.',
    note: 'Prowizję od każdej transakcji nalicza operator płatności Planet Pay, bez opłaty autoryzacyjnej i bez opłaty za raportowanie do KAS. Stawka 1,79 % dotyczy kart wydanych za granicą, w EOG i poza nim. W abonamencie: wynajem terminala płatniczego z dożywotnią gwarancją, aplikacja sprzedażowa POS-UP z aktualizacjami oraz karta SIM z transmisją danych do Centralnego Repozytorium Kas. Urządzenie objęte jest gwarancją 24 miesięcy dla nadleśnictw. Przeglądy ustawowe co 2 lata rozliczane osobno.',
  },
  // klient generuje ofertę PDF sam — dane w lib/oferta-pdf/produkty.ts
  ofertaPdf: true,
  // pierwszy krok na tej karcie to pobranie oferty, nie zapytanie —
  // skrót parametrów i para przycisków nad cennikiem są tu zbędne
  hideHeaderCta: true,
  timeline: {
    label: 'Od zamówienia do pierwszego paragonu',
    heading: 'Proces zakupu i wdrożenia',
    navLabel: 'Wdrożenie',
    lead:
      'Siedem etapów od złożenia zamówienia do przeglądów ustawowych. Całość realizujemy wspólnie z nadleśnictwem.',
    documents: WDROZENIE_DOKUMENTY,
    steps: [
      { icon: ICON.zamowienie, title: 'Zamówienie', note: 'Posnet Pospay 2 w TAKMA' },
      { icon: ICON.formularz, title: 'Dokumenty', note: 'do fiskalizacji', documents: true },
      { icon: ICON.fiskalizacja, title: 'Fiskalizacja', note: 'i umowa z Planet Pay' },
      { icon: ICON.kurier, title: 'Dostawa', note: 'urządzenia do nadleśnictwa' },
      { icon: ICON.szkolenie, title: 'Szkolenie', note: 'leśniczych z obsługi' },
      { icon: ICON.integracja, title: 'Integracja', note: 'z rejestratorami' },
      { icon: ICON.kalendarz, title: 'Przeglądy', note: 'ustawowe co 2 lata' },
    ],
  },
  // filmy na kanale youtube.com/@RejestratoryInfoPL, miniatury w public/filmy (21.12.2026)
  filmsLead: 'Krótkie filmy z lektorem i napisami pokazują krok po kroku, co nacisnąć na urządzeniu.',
  films: [
    {
      youtubeId: 'vafZJmoS1Bk',
      title: 'Aktywacja aplikacji płatniczej',
      duration: '1:14',
      poster: '/filmy/posnet-pospay-2-aktywacja.webp',
      body: 'Pierwsze uruchomienie płatności: wybór formy łączności i pobranie konfiguracji terminala. Zalecamy połączenie przez Wi-Fi.',
    },
    {
      youtubeId: 'rUM2o5XEngA',
      title: 'Wpisanie kodu autoryzacji drukarki',
      duration: '1:00',
      poster: '/filmy/posnet-pospay-2-kod-autoryzacji.webp',
      body: 'Gdzie sprawdzić, na ile dni drukarka jest jeszcze autoryzowana, i jak wpisać kod, który ją odblokowuje lub wydłuża czas jej pracy.',
    },
    {
      youtubeId: 'vtq_-iZqNmg',
      title: 'Ręczne wysłanie danych do repozytorium',
      duration: '1:28',
      poster: '/filmy/posnet-pospay-2-repozytorium.webp',
      body: 'Urządzenie wyłączone bezpośrednio po sprzedaży może nie przesłać danych do repozytorium. Po każdym raporcie dobowym i miesięcznym należy połączyć się z repozytorium ręcznie.',
    },
    {
      youtubeId: 'CNtZd0l143U',
      title: 'Zmiana trybu kasowego na tryb drukarkowy',
      duration: '1:21',
      poster: '/filmy/posnet-pospay-2-tryb-drukarkowy.webp',
      body: 'Jak przełączyć urządzenie w tryb drukarkowy, w którym pracuje jako drukarka fiskalna, a sprzedaż prowadzona jest z aplikacji Leśnik+ na rejestratorze.',
    },
    {
      youtubeId: 'u8jxHhPOhbI',
      title: 'Połączenie z siecią Wi-Fi',
      duration: '0:53',
      poster: '/filmy/posnet-pospay-2-wifi.webp',
      body: 'Jak włączyć Wi-Fi w ustawieniach urządzenia i połączyć je ze swoją siecią. Wi-Fi to zalecana forma łączności urządzenia.',
    },
    {
      youtubeId: 'stNra-Jzi5k',
      title: 'Połączenie z rejestratorem przez Bluetooth',
      duration: '1:35',
      poster: '/filmy/posnet-pospay-2-bluetooth.webp',
      body: 'Jak sparować urządzenie z rejestratorem Zebra TC501 przez Bluetooth. Na liście urządzeń rejestratora należy wybrać nazwę leśnictwa nadaną urządzeniu podczas fiskalizacji.',
    },
    {
      youtubeId: 'MA1kDZ1PY38',
      title: 'Reset urządzenia, które przestało reagować',
      duration: '0:42',
      poster: '/filmy/posnet-pospay-2-reset.webp',
      body: 'Jak ponownie uruchomić zawieszone urządzenie. Na boku, nad gniazdem zasilacza, znajduje się mały przycisk: należy przytrzymać go przez około 5 sekund, a urządzenie wyłączy się i po chwili uruchomi ponownie.',
    },
    {
      youtubeId: 'x1fh3k5r2SY',
      title: 'Zakładanie rolki papieru',
      duration: '0:59',
      poster: '/filmy/posnet-pospay-2-papier.webp',
      body: 'Jak założyć rolkę papieru w trzech krokach. Rolkę należy włożyć tak, aby strona termoczuła papieru przylegała do głowicy drukującej. Jeśli rolka zostanie włożona odwrotnie, urządzenie wykona wydruk, ale na papierze nic się nie pojawi.',
    },
  ],
  // w module przeglądów model zapisywany jest bez „2” — to ten sam sprzęt
  usedBy: { device: 'Posnet Pospay' },
  related: [
    {
      name: 'Posnet Temo Online',
      href: '/produkt/posnet-temo-online',
      note: 'Drukarka fiskalna bez terminala płatniczego — 315 g',
    },
  ],
}

export default function PosnetPospay2Page() {
  return <ProductPage data={data} />
}
