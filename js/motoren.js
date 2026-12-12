/* ============================================================
   VOORRAAD MOSAE MOTOREN
   Dit is de enige plek waar je motoren toevoegt of aanpast.
   De collectie op de homepage én de detailpagina (motor.html)
   lezen allebei uit deze lijst.

   Velden per motor:
   id           unieke naam voor de link, alleen kleine letters, cijfers en streepjes
                (de pagina wordt dan motor.html?id=kawasaki-z900-2023)
   merk, model  bijv. "Kawasaki", "Z900"
   extra        korte toevoeging onder de titel, bijv. "Akrapovič · Quickshifter"
   jaar, km     bouwjaar en kilometerstand (getal, of null als nog onbekend)
   prijs        getal zonder punt, bijv. 9999 (of null = "Prijs volgt")
   status       "" | "topmodel" | "gereserveerd" | "binnenkort"
   inruil       false = inruil bij deze motor niet mogelijk (weglaten of true = wel mogelijk)
   fotos        lijst met foto's, de eerste is de hoofdfoto
                bijv. ["img/motoren/z900-1.jpg", "img/motoren/z900-2.jpg"]
   specs        technische gegevens (leeg laten = "–" op de pagina)
   omschrijving tekst over de motor; lege regel = nieuwe alinea
   opties       lijst met opties/accessoires, bijv. ["Quickshifter", "TFT-display"]
   pluspunten   korte opsomming, bijv. ["1e eigenaar", "Dealer onderhouden"]
   ============================================================ */
const MOTOREN = [
  {
    id: "kawasaki-z900-2023",
    merk: "Kawasaki",
    model: "Z900 Performance",
    extra: "",
    jaar: 2023,
    km: 10708,
    prijs: 9400,
    status: "",
    fotos: [
      "img/motoren/z900-1.jpg",
      "img/motoren/z900-2.jpg",
      "img/motoren/z900-3.jpg",
      "img/motoren/z900-4.jpg",
      "img/motoren/z900-5.jpg",
      "img/motoren/z900-6.jpg"
    ], // reservefoto voor een volgende motor zonder foto's: "img/motoren/z900-fotos-volgen.jpg"
    specs: {
      type: "Naked bike",          // bijv. "Naked bike"
      cc: 948,                     // motorinhoud, bijv. 948
      vermogen: "92 kW (125 pk)",  // bijv. "92 kW (125 pk)"
      cilinders: "4 cilinders",    // bijv. "4 cilinders"
      transmissie: "Handgeschakeld, 6 versnellingen", // bijv. "6 versnellingen"
      kleur: "Zwart/Grijs/Groen",
      apk: "A",                    // rijbewijs / A2-geschikt, bijv. "A (A2 mogelijk)"
      garantie: "3 maanden of 3.000 km" // bijv. "Ja, 6 maanden"
    },
    omschrijving: `Deze Kawasaki Z900 Performance uit 2023 is een naked bike met karakter. De 948 cc viercilinder levert 125 pk, trekt soepel op vanuit lage toeren en blijft doortrekken tot hoog in de toeren. Met 10.708 km op de teller en twee eigenaren is hij nog jong, en hij is uiteraard door ons getest en gecontroleerd.

Deze Z900 heeft het Performance-pakket, met een Akrapovič-uitlaat, een buddyseat-cover en een smoked windscherm. Dat geeft hem een sportieve look en het geluid dat bij deze motor hoort.

Op deze motor krijgt u 3 maanden of 3.000 km garantie op het motorblok en de versnellingsbak. Interesse, of wilt u meer informatie of foto's? Neem contact met ons op voor een afspraak of proefrit, of stel gerust uw vraag.`,
    opties: [
      "ECU geflasht (met factuur)",
      "Quickshifter (met factuur)",
      "Akrapovič-uitlaat",
      "Korte kentekenhouder",
      "Sportieve buddyseat-cover",
      "ABS",
      "Bar-end spiegels",
      "TFT-scherm",
      "Smoked windscherm",
      "Ledverlichting",
      "Power modes",
      "Traction control"
    ],
    pluspunten: []
  },
];

/* ---------- hulpfuncties (niet aanpassen) ---------- */
const BIKE_SVG = '<svg viewBox="0 0 120 70" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" stroke-linejoin="round"><circle cx="25" cy="48" r="17"/><circle cx="95" cy="48" r="17"/><path d="M25 48 L45 26 H68 L80 40 H95"/><path d="M45 26 L55 48 H75 L80 40"/><path d="M68 26 L74 16 H84"/><path d="M38 22 H52"/></svg>';
const euro = n => "€ " + n.toLocaleString("nl-NL");
const kmTekst = n => n.toLocaleString("nl-NL") + " km";
const STATUS_LABEL = {topmodel:"Topmodel", gereserveerd:"Gereserveerd", binnenkort:"Binnenkort"};
const motorNaam = m => `${m.merk} ${m.model}${m.jaar ? ` (${m.jaar})` : ""}`;
const prijsTekst = m => m.status === "gereserveerd" ? "Gereserveerd" : (m.prijs != null ? euro(m.prijs) : "Prijs volgt");
const esc = s => String(s).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
