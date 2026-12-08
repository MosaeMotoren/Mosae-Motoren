/* ============================================================
   CONTACTFORMULIER — verstuurd via Web3Forms
   ------------------------------------------------------------
   1. Ga naar https://web3forms.com en vul info@mosaemotoren.nl in
      bij "Create your Access Key". Je krijgt de sleutel per mail.
   2. Plak die sleutel hieronder tussen de aanhalingstekens.
   (Deze sleutel is bedoeld om in de website te staan; hij is niet geheim.)

   Zolang hier geen sleutel staat, opent het formulier als
   noodoplossing het e-mailprogramma van de bezoeker.
   ============================================================ */
const WEB3FORMS_KEY = "ee19f94d-783c-4352-8516-3331c9714958";

const FORM_FALLBACK_MAIL = "info@mosaemotoren.nl";

/**
 * Koppelt een <form> aan Web3Forms.
 * @param {HTMLFormElement} form
 * @param {object} opties  { motor: "Kawasaki Z900 (2023)" }  (optioneel)
 */
function koppelFormulier(form, opties = {}) {
  const knop = form.querySelector('button[type="submit"]');
  const status = form.querySelector(".form-status");

  const toon = (tekst, soort) => {
    status.textContent = tekst;
    status.className = "form-status " + soort;
    status.hidden = false;
  };

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const f = new FormData(form);
    if (f.get("botcheck")) return;               // spam-robot: stilletjes negeren

    const onderwerp = form.querySelector('[name="onderwerp"]');
    const onderwerpTekst = onderwerp ? onderwerp.options[onderwerp.selectedIndex].text : "Contact";
    const titel = (opties.motor ? opties.motor + " – " : "") + onderwerpTekst;

    /* --- noodoplossing zonder sleutel: e-mailprogramma openen --- */
    if (!WEB3FORMS_KEY) {
      const body = `${opties.motor ? "Motor: " + opties.motor + "\n" : ""}Naam: ${f.get("naam")}\nE-mail: ${f.get("email")}\nTelefoon: ${f.get("tel") || "-"}\nOnderwerp: ${onderwerpTekst}\n\n${f.get("bericht")}`;
      location.href = `mailto:${FORM_FALLBACK_MAIL}?subject=${encodeURIComponent("Website – " + titel)}&body=${encodeURIComponent(body)}`;
      return;
    }

    /* --- versturen via Web3Forms --- */
    const data = {
      access_key: WEB3FORMS_KEY,
      subject: "Nieuw bericht via de website – " + titel,
      from_name: "Website Mosae Motoren",
      Naam: f.get("naam"),
      email: f.get("email"),                     // wordt het antwoordadres in je mail
      Telefoon: f.get("tel") || "-",
      Onderwerp: onderwerpTekst,
      ...(opties.motor ? { Motor: opties.motor } : {}),
      Bericht: f.get("bericht"),
    };

    knop.disabled = true;
    const knopTekst = knop.textContent;
    knop.textContent = "Bezig met versturen…";
    status.hidden = true;

    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify(data),
      });
      const json = await res.json().catch(() => ({}));
      if (res.ok && json.success) {
        form.reset();
        toon("Bedankt voor uw bericht! Wij nemen zo snel mogelijk contact met u op.", "ok");
      } else {
        throw new Error(json.message || "Versturen mislukt");
      }
    } catch (err) {
      toon(`Het versturen is helaas niet gelukt. Probeer het later opnieuw, of bel of app ons op 06 39 89 34 66 of mail naar ${FORM_FALLBACK_MAIL}.`, "fout");
    } finally {
      knop.disabled = false;
      knop.textContent = knopTekst;
    }
  });
}
