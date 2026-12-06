(() => {
  const SETTINGS = 'motocare-site-settings';
  const REVIEWS = 'motocare-reviews';
  const GALLERY = 'motocare-gallery';
  const REQUESTS_API = 'api/requests.php';
  const SESSION_API = 'api/session.php';
  const pagesPreview = location.hostname.toLowerCase().endsWith('github.io');
  let csrfToken = '';
  let serviceRequests = [];
  const adminPhrases = {
    'OWNER ACCESS': 'OMISTAJAN KIRJAUTUMINEN', 'Good to': 'Mukava', 'see you.': 'nähdä sinut.',
    'Sign in to update offers, services, contact details and customer reviews.': 'Kirjaudu sisään päivittääksesi tarjoukset, palvelut, yhteystiedot ja asiakasarvostelut.',
    'USER ID': 'KÄYTTÄJÄTUNNUS', 'PASSWORD': 'SALASANA', 'Admin user ID': 'Ylläpidon käyttäjätunnus', 'Open admin': 'Avaa ylläpito',
    'That user ID or password is not correct.': 'Käyttäjätunnus tai salasana on väärä.', 'Demo access:': 'Esimerkkitunnukset:',
    'Prototype access only. This static demo does not provide production security.': 'Vain prototyyppikäyttöön. Tämä staattinen demo ei tarjoa tuotantotason tietoturvaa.',
    'Sign out': 'Kirjaudu ulos', 'View site': 'Näytä sivusto', 'MOTOCARE / ADMIN': 'MOTOCARE / YLLÄPITO', 'OWNER DESK': 'OMISTAJAN HALLINTA', 'MOTOCARE · OWNER DESK': 'MOTOCARE · OMISTAJAN HALLINTA',
    'Owner': 'Omistajan', 'desk.': 'hallinta.', 'Keep the useful details current. Changes in this prototype save in this browser.': 'Pidä tärkeät tiedot ajan tasalla. Tämän prototyypin muutokset tallentuvat tähän selaimeen.',
    'REVIEWS TO CHECK': 'TARKISTETTAVAT ARVOSTELUT', 'Prototype admin â€” browser storage only': 'Ylläpidon prototyyppi — tallennus selaimessa',
    'Prototype admin — browser storage only': 'Ylläpidon prototyyppi — tallennus selaimessa',
    'Site content and reviews are stored in this browser. Live multi-device updates need a secured server and database.': 'Sivuston sisältö ja arvostelut tallentuvat tähän selaimeen. Usean laitteen reaaliaikaiset päivitykset vaativat suojatun palvelimen ja tietokannan.',
    'Admin sections': 'Ylläpidon osiot', 'Offers & news': 'Tarjoukset ja uutiset', 'Services': 'Palvelut', 'Gallery': 'Galleria', 'Contact & location': 'Yhteystiedot ja sijainti', 'Reviews': 'Arvostelut',
    '01 / PROMOS': '01 / TARJOUKSET', 'Offers &': 'Tarjoukset ja', 'news.': 'uutiset.', 'Save offers': 'Tallenna tarjoukset', 'Show a new offer popup on the website': 'Näytä uusi tarjous ponnahdusikkunassa sivustolla',
    'POPUP TITLE (ENGLISH)': 'PONNAHDUSIKKUNAN OTSIKKO (ENGLANTI)', 'POPUP TITLE (FINNISH)': 'PONNAHDUSIKKUNAN OTSIKKO (SUOMI)', 'POPUP MESSAGE (ENGLISH)': 'PONNAHDUSVIESTI (ENGLANTI)', 'POPUP MESSAGE (FINNISH)': 'PONNAHDUSVIESTI (SUOMI)',
    'BUTTON LABEL (ENGLISH)': 'PAINIKKEEN TEKSTI (ENGLANTI)', 'BUTTON LABEL (FINNISH)': 'PAINIKKEEN TEKSTI (SUOMI)', 'Show scrolling news / offers strip': 'Näytä vierivä uutis- ja tarjouspalkki', 'SCROLLING MESSAGE (ENGLISH)': 'VIERIVÄ VIESTI (ENGLANTI)', 'SCROLLING MESSAGE (FINNISH)': 'VIERIVÄ VIESTI (SUOMI)',
    '02 / WHAT YOU DO': '02 / PALVELUT', 'Save services': 'Tallenna palvelut', 'Show this service on the website': 'Näytä tämä palvelu sivustolla', 'Remove service': 'Poista palvelu',
    'NAME (ENGLISH)': 'NIMI (ENGLANTI)', 'NIMI (SUOMI)': 'NIMI (SUOMI)', 'DESCRIPTION (ENGLISH)': 'KUVAUS (ENGLANTI)', 'KUVAUS (SUOMI)': 'KUVAUS (SUOMI)', 'PRICE (ENGLISH, E.G. €30 OR ASK FOR QUOTE)': 'HINTA (ENGLANTI, ESIM. €30 TAI PYYDÄ TARJOUS)', 'HINTA (SUOMEKSI)': 'HINTA (SUOMEKSI)',
    '03 / WORKSHOP PHOTOS': '03 / KORJAAMOKUVAT', 'ADD A PHOTO (JPEG, PNG OR WEBP · MAX 1.5 MB)': 'LISÄÄ KUVA (JPEG, PNG TAI WEBP · ENINT. 1,5 MB)',
    'New photos are saved in this browser and appear on the website gallery.': 'Uudet kuvat tallentuvat tähän selaimeen ja näkyvät sivuston galleriassa.', 'IMAGE DESCRIPTION (ENGLISH)': 'KUVAN KUVAUS (ENGLANTI)', 'KUVAN KUVAUS (SUOMI)': 'KUVAN KUVAUS (SUOMI)', 'CAPTION (ENGLISH)': 'KUVATEKSTI (ENGLANTI)', 'KUVATEKSTI (SUOMI)': 'KUVATEKSTI (SUOMI)', 'Replace image': 'Vaihda kuva', 'Save caption': 'Tallenna kuvateksti', 'Delete photo': 'Poista kuva', 'PHOTO': 'KUVA',
    '04 / WHERE TO FIND YOU': '04 / SIJAINTI', 'Contact &': 'Yhteystiedot ja', 'location.': 'sijainti.', 'Save details': 'Tallenna tiedot', 'STREET ADDRESS': 'KATUOSOITE', 'POSTAL CODE & CITY': 'POSTINUMERO JA KAUPUNKI', 'PHONE': 'PUHELIN', 'EMAIL': 'SÄHKÖPOSTI',
    'OPENING HOURS (ENGLISH)': 'AUKIOLOAJAT (ENGLANTI)', 'OPENING HOURS (FINNISH)': 'AUKIOLOAJAT (SUOMI)', 'SUNDAY HOURS (ENGLISH)': 'SUNNUNTAIN AUKIOLOAJAT (ENGLANTI)', 'SUNNUNTAI (SUOMEKSI)': 'SUNNUNTAI (SUOMEKSI)', 'GOOGLE MAPS LINK': 'GOOGLE MAPS -LINKKI', 'WHATSAPP NUMBER (COUNTRY CODE, DIGITS ONLY)': 'WHATSAPP-NUMERO (MAATUNNUS, VAIN NUMEROT)',
    '05 / CUSTOMER WORDS': '05 / ASIAKASPALAUTTEET', 'Needs approval': 'Odottaa hyväksyntää', 'Published': 'Julkaistu', 'Denied': 'Hylätty', 'No reviews waiting.': 'Ei odottavia arvosteluja.', 'No published reviews yet.': 'Ei vielä julkaistuja arvosteluja.', 'No denied reviews.': 'Ei hylättyjä arvosteluja.', 'New customer reviews will appear here before they go live.': 'Uudet asiakasarvostelut näkyvät täällä ennen julkaisua.', 'Approve': 'Hyväksy', 'Unpublish': 'Poista julkaisu', 'Deny': 'Hylkää', 'Delete': 'Poista',
    'Motocare · Owner desk': 'Motocare · Ylläpito', 'Clear all demo reviews': 'Tyhjennä kaikki esimerkkipalautteet',
    'Offers saved in this browser.': 'Tarjoukset tallennettu tähän selaimeen.', 'Services saved in this browser.': 'Palvelut tallennettu tähän selaimeen.', 'Contact details saved in this browser.': 'Yhteystiedot tallennettu tähän selaimeen.',
    'Remove “': 'Poistetaanko “', '” from the service list?': '” palveluluettelosta?'
  };
  Object.assign(adminPhrases, {
    'Service': 'Palvelu', 'requests.': 'pyynnöt.', 'Admin sign-in is checked by the website server.': 'Ylläpito tarkistaa kirjautumisen verkkopalvelimella.',
    'Request management becomes available after the website API and database are configured.': 'Pyyntöjen hallinta avautuu, kun sivuston API ja tietokanta on määritetty.',
    'Service requests': 'Palvelupyynnöt', 'INCOMING BOOKINGS': 'Saapuneet varaukset', 'Refresh list': 'Päivitä lista',
    'Bookings saved from the website appear here. Reply opens WhatsApp with a ready-to-edit message.': 'Sivustolta tallennetut varaukset näkyvät täällä. Vastaa WhatsAppissa ja muokkaa viestiä ennen lähettämistä.',
    'No service requests yet.': 'Palvelupyyntöjä ei vielä ole.', 'Could not load requests. Check the API and database setup.': 'Pyyntöjä ei voitu ladata. Tarkista API:n ja tietokannan asetukset.',
    'Request service is not configured on this host yet.': 'Pyyntöpalvelua ei ole vielä määritetty palvelimelle.', 'Name': 'Nimi', 'Service': 'Palvelu', 'Requested': 'Toivottu aika', 'Phone': 'Puhelin',
    'Reply via WhatsApp': 'Vastaa WhatsAppissa', 'New': 'Uusi', 'Contacted': 'Otettu yhteyttä', 'Confirmed': 'Vahvistettu', 'Completed': 'Valmis', 'Cancelled': 'Peruutettu',
    'WhatsApp opened. Send the message there, then update the status here.': 'WhatsApp avattiin. Lähetä viesti siellä ja päivitä sitten tila täällä.',
    'Request status saved.': 'Pyynnön tila tallennettu.', 'Could not update request status.': 'Pyynnön tilaa ei voitu päivittää.',
    'Write a reply for': 'Kirjoita vastaus asiakkaalle', 'Refreshing requests…': 'Päivitetään pyyntöjä…', 'Admin API is not configured on this preview yet.': 'Ylläpidon API:a ei ole vielä määritetty tässä esikatselussa.'
  });
  Object.assign(adminPhrases, {
    'Security': 'Tietoturva', '06 / ACCOUNT PROTECTION': '06 / TILIN SUOJAUS', 'Security.': 'Tietoturva.',
    'Update your admin password and add an authenticator app as a second sign-in step.': 'Vaihda ylläpidon salasana ja lisää tunnistussovellus toiseksi kirjautumisvaiheeksi.',
    'Change password': 'Vaihda salasana', 'CURRENT PASSWORD': 'NYKYINEN SALASANA', 'NEW PASSWORD (14 CHARACTERS MINIMUM)': 'UUSI SALASANA (VÄHINTÄÄN 14 MERKKIÄ)', 'CONFIRM NEW PASSWORD': 'VAHVISTA UUSI SALASANA', 'Update password': 'Päivitä salasana',
    'Two-factor authentication': 'Kaksivaiheinen tunnistautuminen', 'Checking account security…': 'Tarkistetaan tilin suojausta…', 'Set up authenticator': 'Ota tunnistussovellus käyttöön', 'CURRENT PASSWORD TO CONFIRM': 'VAHVISTA NYKYISELLÄ SALASANALLA', 'In your authenticator app, add this key manually:': 'Lisää tämä avain tunnistussovellukseen manuaalisesti:', 'Or copy the setup link:': 'Tai kopioi määrityslinkki:', '6-DIGIT AUTHENTICATOR CODE': '6-NUMEROINEN TUNNISTUSKOODI', 'Verify and enable': 'Vahvista ja ota käyttöön',
    'Save these recovery codes somewhere private. Each works once.': 'Tallenna palautuskoodit turvalliseen paikkaan. Kukin koodi toimii kerran.', 'I saved these codes somewhere safe': 'Olen tallentanut koodit turvalliseen paikkaan', 'Continue': 'Jatka', 'Turn off two-factor authentication': 'Poista kaksivaiheinen tunnistautuminen käytöstä', 'Turn off 2FA': 'Poista 2FA käytöstä', 'AUTHENTICATOR OR RECOVERY CODE': 'TUNNISTUS- TAI PALAUTUSKOODI', '6-digit code or recovery code': '6-numeroinen koodi tai palautuskoodi', 'Security settings loaded.': 'Suojausasetukset ladattu.', 'Two-factor authentication is on.': 'Kaksivaiheinen tunnistautuminen on käytössä.', 'Two-factor authentication is off.': 'Kaksivaiheinen tunnistautuminen ei ole käytössä.', 'Password updated. Other sessions have been signed out.': 'Salasana päivitetty. Muut istunnot on kirjattu ulos.', 'Authenticator is ready. Save the recovery codes now.': 'Tunnistussovellus on valmis. Tallenna palautuskoodit nyt.', 'Two-factor authentication enabled.': 'Kaksivaiheinen tunnistautuminen otettu käyttöön.', 'Two-factor authentication disabled.': 'Kaksivaiheinen tunnistautuminen poistettu käytöstä.', 'The security service is unavailable.': 'Suojauspalvelu ei ole käytettävissä.', 'Start setup again; the temporary setup code expired.': 'Aloita määritys uudelleen. Väliaikainen koodi vanheni.', 'Password or authenticator code is not correct.': 'Salasana tai tunnistuskoodi on väärä.', 'Current password is not correct.': 'Nykyinen salasana on väärä.', 'Use a new password with at least 14 characters and no more than 72 bytes.': 'Käytä vähintään 14 merkin salasanaa, enintään 72 tavua.', 'The new passwords do not match.': 'Uudet salasanat eivät täsmää.', 'That code is not valid. Check your authenticator app and try again.': 'Koodi ei kelpaa. Tarkista tunnistussovelluksesi ja yritä uudelleen.'
  });
  const originalText = new WeakMap();
  function applyAdminLanguage(language) {
    document.documentElement.lang = language;
    const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
    let node;
    while ((node = walker.nextNode())) {
      if (!originalText.has(node)) originalText.set(node, node.nodeValue);
      const source = originalText.get(node);
      const trimmed = source.trim();
      const translated = language === 'fi' ? (adminPhrases[trimmed] || trimmed) : trimmed;
      node.nodeValue = source.replace(trimmed, translated);
    }
    document.querySelectorAll('[placeholder]').forEach((input) => {
      if (!input.dataset.placeholderEn) input.dataset.placeholderEn = input.placeholder;
      const en = input.dataset.placeholderEn;
      input.placeholder = language === 'fi' ? ({ 'Password': 'Salasana', 'Admin user ID': 'Ylläpidon käyttäjätunnus' }[en] || en) : en;
    });
    document.querySelectorAll('[data-admin-lang]').forEach((button) => {
      const active = button.dataset.adminLang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    try { localStorage.setItem('motocare-admin-language', language); } catch {}
  }
  document.querySelectorAll('[data-admin-lang]').forEach((button) => button.addEventListener('click', () => { applyAdminLanguage(button.dataset.adminLang); renderServiceRequests(); if (!pagesPreview && app && !app.hidden) loadSecuritySettings(); }));
  applyAdminLanguage(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en');
  const galleryDefaults = [
    { id: 'moto-photo-01', src: 'Photos/WhatsApp Image 2026-12-05 at 20.45.20.jpeg', altEn: 'Motocare technician changing a Jaguar tire outdoors', altFi: 'Motocaren asentaja vaihtaa Jaguarin rengasta ulkona', captionEn: 'On-site tire change', captionFi: 'Renkaanvaihto asiakkaan luona' },
    { id: 'moto-photo-02', src: 'Photos/WhatsApp Image 2026-12-05 at 20.45.49.jpeg', altEn: 'Motocare technician working on a Toyota wheel', altFi: 'Motocaren asentaja työskentelee Toyotan renkaan parissa', captionEn: 'Seasonal wheel swap', captionFi: 'Kausirenkaiden vaihto' },
    { id: 'moto-photo-03', src: 'Photos/WhatsApp Image 2026-12-05 at 20.46.10.jpeg', altEn: 'Motocare technician checking under a car hood', altFi: 'Motocaren asentaja tarkistaa auton konepellin alta', captionEn: 'A quick under-hood check', captionFi: 'Nopea tarkistus konepellin alta' }
  ];
  const defaults = {
    offers: { popupEnabled: false, popupTitleEn: 'A little something for your next visit', popupTitleFi: 'Pieni etu seuraavalle käynnillesi', popupTextEn: 'Add your current offer details here.', popupTextFi: 'Lisää tähän ajankohtaisen tarjouksen tiedot.', popupCtaEn: 'Book a time', popupCtaFi: 'Varaa aika', tickerEnabled: false, tickerEn: 'Seasonal tire change appointments now open · Book your visit', tickerFi: 'Kausirenkaiden ajanvaraus on avoinna · Varaa aikasi' },
    business: { address: 'Pateniemenranta 3', city: '90800 Oulu, Finland', phone: '+358 44 246 5036', email: 'info@motocare.fi', hoursEn: 'Mon–Sat · 11:00–19:00', hoursFi: 'Ma–la · 11.00–19.00', hoursSunEn: 'Sunday · Closed', hoursSunFi: 'Sunnuntai · Suljettu', mapsUrl: 'https://maps.google.com/?q=Pateniemenranta+3,+90800+Oulu', whatsapp: '358442465036' },
    services: [
      { en: 'Seasonal Tire Change', fi: 'Kausirenkaiden vaihto', descEn: 'Fast, reliable summer and winter tire swaps. Includes tread inspection, hub cleaning, precision torque tightening, and exact tire pressure adjustment for safe seasonal driving.', descFi: 'Nopea ja luotettava kesä- ja talvirenkaiden vaihto. Sisältää urasyvyyden tarkistuksen, napojen puhdistuksen, momenttiavaimella kiristyksen ja rengaspaineiden säädön turvallista ajoa varten.', tagEn: 'SEASONAL CARE', tagFi: 'KAUSIHUOLTO', visible: true },
      { en: 'Tire Storage', fi: 'Rengashotelli', descEn: 'Free up space at home with our secure, climate-controlled tire hotel. We clean, inspect, label, and properly store your off-season wheels until next season.', descFi: 'Säästä tilaa kotona turvallisessa ja lämpötilasäädellyssä rengashotellissamme. Puhdistamme, tarkastamme ja merkitsemme renkaat sekä säilytämme ne asianmukaisesti seuraavaan kauteen asti.', tagEn: 'TIRE HOTEL', tagFi: 'RENGASHOTELLI', visible: true },
      { en: 'Car Key Programming', fi: 'Auton avainten ohjelmointi', descEn: 'Need a spare or replacement key? We supply, cut, and program transponder keys, remote fobs, and smart keycards for a wide range of vehicle makes and models.', descFi: 'Tarvitsetko vara- tai korvaavan avaimen? Toimitamme, leikkaamme ja ohjelmoimme transponderiavaimia, kauko-ohjaimia ja älyavaimia moniin automerkkeihin ja -malleihin.', tagEn: 'KEYS & SECURITY', tagFi: 'AVAIMET JA TURVALLISUUS', visible: true },
      { en: 'Basic Car Maintenance', fi: 'Auton perushuolto', descEn: 'Engine oil, filter, and transmission oil changes using manufacturer specifications help protect performance and extend engine life.', descFi: 'Moottoriöljyn ja suodattimen vaihto sekä vaihteistoöljyn huolto valmistajan ohjeiden mukaan suojaavat suorituskykyä ja pidentävät moottorin käyttöikää.', tagEn: 'OIL & FLUIDS', tagFi: 'ÖLJYT JA NESTEET', visible: true },
      { en: 'Winter Care Service', fi: 'Talvihuolto', descEn: 'Get ready for freezing weather with a battery health test, coolant and washer-fluid freeze protection check, lubricated door seals, and wiper and heater inspection.', descFi: 'Valmistaudu pakkasiin: tarkistamme akun kunnon, jäähdytys- ja pesunesteiden pakkasenkeston, voitelemme ovitiivisteet sekä tarkastamme pyyhkijät ja lämmittimen.', tagEn: 'WINTER READY', tagFi: 'VALMIS TALVEEN', visible: true },
      { en: 'Car Wash', fi: 'Auton pesu', descEn: 'Remove corrosive road salt and grime with a snow-foam pre-wash, deep wheel clean, scratch-free hand wash, and spot-free microfiber drying.', descFi: 'Poistamme syövyttävän tiesuolan ja lian vaahtoesipesulla, huolellisella vanteiden puhdistuksella, naarmuttomalla käsinpesulla ja jälkiä jättämättömällä mikrokuitukuivauksella.', tagEn: 'CLEAN FINISH', tagFi: 'PUHDAS LOPPUTULOS', visible: true }
    ]
  };
  let state;
  try { state = { ...defaults, ...JSON.parse(localStorage.getItem(SETTINGS) || '{}') }; } catch { state = structuredClone(defaults); }
  state.offers = { ...defaults.offers, ...(state.offers || {}) };
  state.business = { ...defaults.business, ...(state.business || {}) };
  state.services = Array.isArray(state.services) ? state.services : structuredClone(defaults.services);
  state.services = state.services.filter((service) => service && typeof service === 'object').map((service) => ({ priceEn: 'Ask for quote', priceFi: 'Pyydä tarjous', ...service }));

  const login = document.querySelector('#admin-login');
  const app = document.querySelector('#admin-app');
  const loginForm = document.querySelector('#login-form');
  function showApp(authorized) { login.hidden = authorized; app.hidden = !authorized; if (authorized) { fillForms(); renderServices(); renderGallery(); renderReviews(); loadServiceRequests(); if (!pagesPreview) loadSecuritySettings(); } }
  async function getSession() {
    const response = await fetch(SESSION_API, { credentials: 'same-origin', cache: 'no-store' });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'Admin service is unavailable.');
    csrfToken = result.csrfToken || '';
    return result;
  }
  if (pagesPreview) {
    window.setTimeout(() => showApp(true), 0);
    login.remove();
    document.querySelector('#logout').hidden = true;
    const warning = document.querySelector('.demo-warning');
    const setPreviewWarning = () => {
      const finnish = localStorage.getItem('motocare-admin-language') === 'fi';
      warning.querySelector('strong').textContent = finnish ? 'Esikatselu — vain tämä selain' : 'Preview only — this browser';
      warning.querySelector('span').textContent = finnish
        ? 'Esimerkkivaraukset ja muutokset tallentuvat vain tähän selaimeen. Ne eivät siirry Motocaren omistajan laitteille. Oikeat varaukset vaativat palvelimen käyttöönoton.'
        : 'Demo requests and edits stay in this browser. They do not reach Motocare’s owner devices. Real shared bookings need the server to be set up.';
      const notice = document.querySelector('#security-preview-note');
      if (notice) {
        notice.hidden = false;
        notice.textContent = finnish
          ? 'Esikatselussa suojausasetukset ovat vain esittelyä varten. Käytä salasanan vaihtoa ja 2FA:ta vasta PHP-palvelimella HTTPS-yhteyden kautta.'
          : 'Security settings are shown as a preview only here. Change passwords and enable 2FA only on the PHP host over HTTPS.';
        const status = document.querySelector('#two-factor-status');
        if (status) status.textContent = notice.textContent;
      }
    };
    setPreviewWarning();
    document.querySelectorAll('[data-admin-lang]').forEach((button) => button.addEventListener('click', setPreviewWarning));
    const securityNotice = document.querySelector('#security-preview-note');
    securityNotice.hidden = false;
    securityNotice.textContent = localStorage.getItem('motocare-admin-language') === 'fi'
      ? 'Esikatselussa suojausasetukset ovat vain esittelyä varten. Käytä salasanan vaihtoa ja 2FA:ta vasta PHP-palvelimella HTTPS-yhteyden kautta.'
      : 'Security settings are shown as a preview only here. Change passwords and enable 2FA only on the PHP host over HTTPS.';
    document.querySelectorAll('#security-admin input, #security-admin button').forEach((control) => { control.disabled = true; });
    document.querySelector('#two-factor-status').textContent = securityNotice.textContent;
  } else getSession().then((result) => showApp(Boolean(result.authenticated))).catch(() => {
    showApp(false);
    const error = document.querySelector('#login-error');
    error.textContent = localStorage.getItem('motocare-admin-language') === 'fi' ? 'Ylläpidon API:a ei ole vielä määritetty tässä esikatselussa.' : 'Admin API is not configured on this preview yet.';
    error.hidden = false;
  });
  loginForm.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = loginForm.querySelector('button[type="submit"]');
    const error = document.querySelector('#login-error');
    button.disabled = true;
    error.hidden = true;
    try {
      if (!csrfToken) await getSession();
      const data = new FormData(loginForm);
      const response = await fetch(SESSION_API, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken }, body: JSON.stringify({ username: data.get('username'), password: data.get('password'), twoFactorCode: data.get('twoFactorCode') }) });
      const result = await response.json();
      if (result.needsTwoFactor) {
        const factor = document.querySelector('#login-2fa-field');
        factor.hidden = false;
        factor.querySelector('input').required = true;
        factor.querySelector('input').focus();
        error.textContent = localStorage.getItem('motocare-admin-language') === 'fi' ? 'Anna tunnistussovelluksen koodi tai kertakäyttöinen palautuskoodi.' : 'Enter an authenticator code or one-time recovery code.';
        error.hidden = false;
        return;
      }
      if (!response.ok) throw new Error(result.error || 'Sign in failed.');
      csrfToken = result.csrfToken || csrfToken;
      loginForm.reset();
      showApp(true);
    } catch (reason) {
      error.textContent = reason.message || 'Could not sign in. Check the server setup and try again.';
      error.hidden = false;
    } finally { button.disabled = false; }
  });
  document.querySelector('#logout').addEventListener('click', async () => {
    try { await fetch(SESSION_API, { method: 'DELETE', credentials: 'same-origin', headers: { 'X-CSRF-Token': csrfToken } }); } catch {}
    csrfToken = '';
    showApp(false);
    getSession().catch(() => {});
  });

  function securityText(en, fi) { return localStorage.getItem('motocare-admin-language') === 'fi' ? fi : en; }
  async function securityRequest(payload) {
    const response = await fetch('api/security.php', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken, Accept: 'application/json' }, body: JSON.stringify(payload) });
    const result = await response.json();
    if (!response.ok) throw new Error(result.error || 'The security service is unavailable.');
    if (result.csrfToken) csrfToken = result.csrfToken;
    return result;
  }
  async function loadSecuritySettings() {
    try {
      const response = await fetch('api/security.php', { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'The security service is unavailable.');
      if (result.csrfToken) csrfToken = result.csrfToken;
      document.querySelector('#two-factor-status').textContent = result.twoFactorEnabled
        ? securityText('Two-factor authentication is on.', 'Kaksivaiheinen tunnistautuminen on käytössä.')
        : securityText('Two-factor authentication is off.', 'Kaksivaiheinen tunnistautuminen ei ole käytössä.');
      document.querySelector('#two-factor-start').hidden = result.twoFactorEnabled;
      document.querySelector('#two-factor-start-password').hidden = result.twoFactorEnabled;
      document.querySelector('#two-factor-disable-form').hidden = !result.twoFactorEnabled;
    } catch (reason) {
      document.querySelector('#two-factor-status').textContent = reason.message || securityText('The security service is unavailable.', 'Suojauspalvelu ei ole käytettävissä.');
      document.querySelector('#two-factor-start').disabled = true;
      document.querySelector('#password-change-form button').disabled = true;
    }
  }
  document.querySelector('#password-change-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const feedback = document.querySelector('#password-feedback');
    const values = new FormData(form);
    try {
      await securityRequest({ action: 'change_password', currentPassword: values.get('currentPassword'), newPassword: values.get('newPassword'), confirmPassword: values.get('confirmPassword') });
      form.reset();
      feedback.textContent = securityText('Password updated. Other sessions have been signed out.', 'Salasana päivitetty. Muut istunnot on kirjattu ulos.');
    } catch (reason) { feedback.textContent = reason.message; }
  });
  document.querySelector('#two-factor-start').addEventListener('click', async () => {
    const feedback = document.querySelector('#two-factor-feedback');
    try {
      const currentPassword = document.querySelector('#two-factor-current-password').value;
      const result = await securityRequest({ action: 'begin_2fa', currentPassword });
      document.querySelector('#two-factor-current-password').value = '';
      document.querySelector('#totp-secret').textContent = result.secret;
      document.querySelector('#totp-uri').value = result.otpauthUri;
      document.querySelector('#two-factor-setup').hidden = false;
      document.querySelector('#two-factor-start').hidden = true;
      feedback.textContent = '';
    } catch (reason) { feedback.textContent = reason.message; }
  });
  document.querySelector('#two-factor-confirm').addEventListener('click', async () => {
    const feedback = document.querySelector('#two-factor-feedback');
    try {
      const code = document.querySelector('#two-factor-confirm-code').value.trim();
      const result = await securityRequest({ action: 'confirm_2fa', code });
      document.querySelector('#two-factor-setup').hidden = true;
      document.querySelector('#two-factor-confirm-code').value = '';
      document.querySelector('#totp-secret').textContent = '';
      document.querySelector('#totp-uri').value = '';
      document.querySelector('#recovery-codes').textContent = result.recoveryCodes.join('\n');
      document.querySelector('#recovery-acknowledge').checked = false;
      document.querySelector('#recovery-done').disabled = true;
      document.querySelector('#recovery-box').hidden = false;
      document.querySelector('#two-factor-status').textContent = securityText('Two-factor authentication is on.', 'Kaksivaiheinen tunnistautuminen on käytössä.');
      document.querySelector('#two-factor-disable-form').hidden = false;
      document.querySelector('#two-factor-start-password').hidden = true;
      feedback.textContent = securityText('Authenticator is ready. Save the recovery codes now.', 'Tunnistussovellus on valmis. Tallenna palautuskoodit nyt.');
    } catch (reason) { feedback.textContent = reason.message; }
  });
  document.querySelector('#recovery-acknowledge').addEventListener('change', (event) => { document.querySelector('#recovery-done').disabled = !event.currentTarget.checked; });
  document.querySelector('#recovery-done').addEventListener('click', () => { document.querySelector('#recovery-box').hidden = true; document.querySelector('#recovery-codes').textContent = ''; });
  document.querySelector('#two-factor-disable-form').addEventListener('submit', async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const values = new FormData(form);
    const feedback = document.querySelector('#two-factor-feedback');
    try {
      await securityRequest({ action: 'disable_2fa', currentPassword: values.get('currentPassword'), code: values.get('code') });
      form.reset();
      document.querySelector('#two-factor-status').textContent = securityText('Two-factor authentication is off.', 'Kaksivaiheinen tunnistautuminen ei ole käytössä.');
      document.querySelector('#two-factor-disable-form').hidden = true;
      document.querySelector('#two-factor-start-password').hidden = false;
      document.querySelector('#two-factor-start').hidden = false;
      feedback.textContent = securityText('Two-factor authentication disabled.', 'Kaksivaiheinen tunnistautuminen poistettu käytöstä.');
    } catch (reason) { feedback.textContent = reason.message; }
  });

  function fillForms() {
    const values = { 'popup-enabled': state.offers.popupEnabled, 'popup-title-en': state.offers.popupTitleEn, 'popup-title-fi': state.offers.popupTitleFi, 'popup-text-en': state.offers.popupTextEn, 'popup-text-fi': state.offers.popupTextFi, 'popup-cta-en': state.offers.popupCtaEn, 'popup-cta-fi': state.offers.popupCtaFi, 'ticker-enabled': state.offers.tickerEnabled, 'ticker-en': state.offers.tickerEn, 'ticker-fi': state.offers.tickerFi, address: state.business.address, city: state.business.city, phone: state.business.phone, email: state.business.email, 'hours-en': state.business.hoursEn, 'hours-fi': state.business.hoursFi, 'hours-sun-en': state.business.hoursSunEn || defaults.business.hoursSunEn, 'hours-sun-fi': state.business.hoursSunFi || defaults.business.hoursSunFi, 'maps-url': state.business.mapsUrl, whatsapp: state.business.whatsapp };
    Object.entries(values).forEach(([id, value]) => { const field = document.getElementById(id); if (field.type === 'checkbox') field.checked = Boolean(value); else field.value = value || ''; });
  }
  function value(id) { const field = document.getElementById(id); return field.type === 'checkbox' ? field.checked : field.value.trim(); }
  function persist() { localStorage.setItem(SETTINGS, JSON.stringify(state)); }
  document.querySelector('[data-save="offers"]').addEventListener('click', () => {
    state.offers = { popupEnabled: value('popup-enabled'), popupTitleEn: value('popup-title-en'), popupTitleFi: value('popup-title-fi'), popupTextEn: value('popup-text-en'), popupTextFi: value('popup-text-fi'), popupCtaEn: value('popup-cta-en'), popupCtaFi: value('popup-cta-fi'), tickerEnabled: value('ticker-enabled'), tickerEn: value('ticker-en'), tickerFi: value('ticker-fi') };
    persist(); savedMessage('offers', 'Offers saved in this browser.');
  });
  document.querySelector('[data-save="business"]').addEventListener('click', () => {
    const mapInput = document.querySelector('#maps-url');
    try { const mapUrl = new URL(mapInput.value); if (mapUrl.protocol !== 'https:' || !['maps.google.com', 'google.com', 'www.google.com'].includes(mapUrl.hostname)) throw new Error('Use an HTTPS Google Maps link.'); }
    catch { mapInput.setCustomValidity('Enter a valid HTTPS Google Maps link.'); mapInput.reportValidity(); return; }
    mapInput.setCustomValidity('');
    state.business = { address: value('address'), city: value('city'), phone: value('phone'), email: value('email'), hoursEn: value('hours-en'), hoursFi: value('hours-fi'), hoursSunEn: value('hours-sun-en'), hoursSunFi: value('hours-sun-fi'), mapsUrl: value('maps-url'), whatsapp: value('whatsapp').replace(/\D/g, '') };
    persist(); savedMessage('business', 'Contact details saved in this browser.');
  });
  function savedMessage(section, message) { const button = document.querySelector(`[data-save="${section}"]`); const old = button.textContent; button.textContent = message; setTimeout(() => { button.textContent = old; }, 2200); }

  function renderServices() {
    const root = document.querySelector('#service-editor'); root.replaceChildren();
    state.services.forEach((service, index) => {
      const card = document.createElement('article'); card.className = 'admin-card service-edit-card';
      card.innerHTML = `<div class="service-edit-head"><span class="service-index">${String(index + 1).padStart(2, '0')}</span><label class="admin-check"><input type="checkbox" data-key="visible" ${service.visible ? 'checked' : ''}><span>Show this service on the website</span></label><button class="service-remove" type="button">Remove service</button></div>
        <div class="admin-form-grid"><label class="field"><span>NAME (ENGLISH)</span><input data-key="en" maxlength="70"></label><label class="field"><span>NIMI (SUOMI)</span><input data-key="fi" maxlength="70"></label><label class="field"><span>DESCRIPTION (ENGLISH)</span><textarea data-key="descEn" rows="3" maxlength="500"></textarea></label><label class="field"><span>KUVAUS (SUOMI)</span><textarea data-key="descFi" rows="3" maxlength="500"></textarea></label><label class="field"><span>PRICE (ENGLISH, E.G. €30 OR ASK FOR QUOTE)</span><input data-key="priceEn" maxlength="50"></label><label class="field"><span>HINTA (SUOMEKSI)</span><input data-key="priceFi" maxlength="50"></label></div>`;
      card.querySelectorAll('[data-key]').forEach((input) => { const key = input.dataset.key; if (input.type === 'checkbox') input.checked = Boolean(service[key]); else input.value = service[key] || ''; input.addEventListener('input', () => { service[key] = input.type === 'checkbox' ? input.checked : input.value; }); });
      card.querySelector('.service-remove').addEventListener('click', () => { if (!window.confirm(`Remove “${service.en}” from the service list?`)) return; state.services = state.services.filter((item) => item !== service); renderServices(); });
      root.append(card);
    });
    applyAdminLanguage(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en');
  }
  document.querySelector('[data-save="services"]').addEventListener('click', () => { persist(); savedMessage('services', 'Services saved in this browser.'); });

  function readGallery() {
    try { const saved = localStorage.getItem(GALLERY); if (!saved) return structuredClone(galleryDefaults); const parsed = JSON.parse(saved); return Array.isArray(parsed) ? parsed.filter((item) => item && typeof item.id === 'string' && typeof item.src === 'string' && (item.src.startsWith('Photos/') || /^data:image\/(jpeg|png|webp);base64,/i.test(item.src))) : structuredClone(galleryDefaults); }
    catch { return structuredClone(galleryDefaults); }
  }
  let galleryItems = readGallery();
  function persistGallery() {
    try { localStorage.setItem(GALLERY, JSON.stringify(galleryItems)); return true; }
    catch { galleryMessage('Browser storage is full. Try a smaller image or delete an old one.'); return false; }
  }
  function galleryMessage(message) { document.querySelector('#gallery-feedback').textContent = message; }
  function renderGallery() {
    const root = document.querySelector('#gallery-editor'); root.replaceChildren();
    galleryItems.forEach((item, index) => {
      const card = document.createElement('article'); card.className = 'admin-card gallery-edit-card';
      const img = document.createElement('img'); img.src = item.src; img.alt = item.altEn || ''; img.loading = 'lazy';
      const preview = document.createElement('div'); preview.className = 'gallery-edit-preview'; preview.append(img);
      const content = document.createElement('div'); content.className = 'gallery-edit-content';
      const title = document.createElement('strong'); title.className = 'gallery-edit-title'; title.textContent = `PHOTO ${String(index + 1).padStart(2, '0')}`;
      const fields = document.createElement('div'); fields.className = 'admin-form-grid';
      [['altEn', 'IMAGE DESCRIPTION (ENGLISH)'], ['altFi', 'KUVAN KUVAUS (SUOMI)'], ['captionEn', 'CAPTION (ENGLISH)'], ['captionFi', 'KUVATEKSTI (SUOMI)']].forEach(([key, label]) => {
        const field = document.createElement('label'); field.className = 'field';
        const caption = document.createElement('span'); caption.textContent = label;
        const input = document.createElement('input'); input.maxLength = 140; input.value = item[key] || ''; input.addEventListener('input', () => { item[key] = input.value; });
        field.append(caption, input); fields.append(field);
      });
      const actions = document.createElement('div'); actions.className = 'gallery-edit-actions';
      const replaceLabel = document.createElement('label'); replaceLabel.className = 'gallery-replace'; replaceLabel.textContent = 'Replace image';
      const replaceInput = document.createElement('input'); replaceInput.type = 'file'; replaceInput.accept = 'image/jpeg,image/png,image/webp';
      replaceInput.addEventListener('change', () => readImage(replaceInput.files[0], (dataUrl) => { const previous = item.src; item.src = dataUrl; if (persistGallery()) { renderGallery(); galleryMessage('Photo replaced and saved in this browser.'); } else item.src = previous; }));
      replaceLabel.append(replaceInput);
      const save = document.createElement('button'); save.type = 'button'; save.className = 'admin-save'; save.textContent = 'Save caption'; save.addEventListener('click', () => { if (persistGallery()) galleryMessage('Photo details saved in this browser.'); });
      const remove = document.createElement('button'); remove.type = 'button'; remove.className = 'gallery-delete'; remove.textContent = 'Delete photo'; remove.addEventListener('click', () => { if (!window.confirm('Delete this gallery photo?')) return; galleryItems = galleryItems.filter((photo) => photo.id !== item.id); if (persistGallery()) { renderGallery(); galleryMessage('Photo deleted from the website gallery.'); } });
      actions.append(replaceLabel, save, remove); content.append(title, fields, actions); card.append(preview, content); root.append(card);
    });
    applyAdminLanguage(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en');
  }
  function readImage(file, done) {
    if (!file) return;
    if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) { galleryMessage('Choose a JPEG, PNG or WebP image.'); return; }
    if (file.size > 1.5 * 1024 * 1024) { galleryMessage('This image is over 1.5 MB. Please choose a smaller photo.'); return; }
    const reader = new FileReader(); reader.addEventListener('load', () => done(reader.result)); reader.addEventListener('error', () => galleryMessage('The image could not be read. Please try another file.')); reader.readAsDataURL(file);
  }
  document.querySelector('#gallery-upload').addEventListener('change', (event) => readImage(event.target.files[0], (dataUrl) => {
    const id = globalThis.crypto?.randomUUID?.() || `photo-${Date.now()}`;
    galleryItems.push({ id, src: dataUrl, altEn: 'Motocare workshop photo', altFi: 'Motocaren korjaamokuva', captionEn: 'From our workshop', captionFi: 'Korjaamoltamme' });
    if (persistGallery()) { renderGallery(); galleryMessage('Photo added to the website gallery.'); } else galleryItems.pop();
    event.target.value = '';
  }));

  const tabs = [...document.querySelectorAll('.admin-tab')]; let reviewView = 'pending';
  function readReviews() { try { const items = JSON.parse(localStorage.getItem(REVIEWS) || '[]'); return Array.isArray(items) ? items.filter((item) => item && item.id && item.status) : []; } catch { return []; } }
  const requestRoot = document.querySelector('#service-request-list');
  const requestFeedback = document.querySelector('#requests-feedback');
  const requestLanguage = () => localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en';
  const requestCopy = (key, en, fi) => requestLanguage() === 'fi' ? (adminPhrases[key] || fi) : en;
  function setRequestFeedback(key, en, fi) { requestFeedback.textContent = requestCopy(key, en, fi); }
  async function loadServiceRequests() {
    if (pagesPreview) {
      try {
        const saved = JSON.parse(localStorage.getItem('motocare-demo-requests') || '[]');
        serviceRequests = Array.isArray(saved) ? saved : [];
        renderServiceRequests();
        requestFeedback.textContent = '';
      } catch {
        requestRoot.replaceChildren();
        requestFeedback.textContent = requestLanguage() === 'fi' ? 'Esikatselupyyntöjä ei voitu ladata.' : 'Could not load preview requests.';
      }
      return;
    }
    setRequestFeedback('Refreshing requests…', 'Refreshing requests…', 'Päivitetään pyyntöjä…');
    try {
      const response = await fetch(`${REQUESTS_API}?_=${Date.now()}`, { credentials: 'same-origin', cache: 'no-store', headers: { Accept: 'application/json' } });
      const result = await response.json();
      if (!response.ok) throw new Error(result.error || 'Could not load requests. Check the API and database setup.');
      serviceRequests = Array.isArray(result.requests) ? result.requests : [];
      renderServiceRequests();
      requestFeedback.textContent = '';
    } catch (reason) {
      requestRoot.replaceChildren();
      setRequestFeedback('Could not load requests. Check the API and database setup.', 'Could not load requests. Check the API and database setup.', 'Pyyntöjä ei voitu ladata. Tarkista API:n ja tietokannan asetukset.');
    }
  }
  function renderServiceRequests() {
    if (!requestRoot) return;
    const language = requestLanguage();
    if (!serviceRequests.length) {
      const empty = document.createElement('p'); empty.className = 'request-empty';
      empty.textContent = requestCopy('No service requests yet.', 'No service requests yet.', 'Palvelupyyntöjä ei vielä ole.');
      requestRoot.replaceChildren(empty); return;
    }
    const statusNames = language === 'fi'
      ? { new: 'Uusi', contacted: 'Otettu yhteyttä', confirmed: 'Vahvistettu', completed: 'Valmis', cancelled: 'Peruutettu' }
      : { new: 'New', contacted: 'Contacted', confirmed: 'Confirmed', completed: 'Completed', cancelled: 'Cancelled' };
    const fragment = document.createDocumentFragment();
    serviceRequests.forEach((request) => {
      const card = document.createElement('article'); card.className = 'request-card'; card.dataset.status = request.status;
      const details = document.createElement('div');
      const heading = document.createElement('h3'); heading.textContent = request.customer_name;
      const service = document.createElement('p'); service.textContent = request.service_name;
      const meta = document.createElement('div'); meta.className = 'request-meta';
      const date = document.createElement('time');
      const requested = new Date(`${request.requested_date}T12:00:00`);
      date.textContent = `${language === 'fi' ? 'Toivottu aika' : 'Requested'}: ${requested.toLocaleDateString(language === 'fi' ? 'fi-FI' : 'en-GB', { weekday: 'short', day: 'numeric', month: 'short', year: 'numeric' })} · ${request.requested_time}`;
      const phone = document.createElement('a'); phone.href = `tel:+${request.customer_phone}`; phone.textContent = `+${request.customer_phone}`;
      const created = document.createElement('time'); created.dateTime = request.created_at;
      created.textContent = new Date(String(request.created_at).replace(' ', 'T')).toLocaleString(language === 'fi' ? 'fi-FI' : 'en-GB', { dateStyle: 'medium', timeStyle: 'short' });
      meta.append(date, phone, created);
      const status = document.createElement('p'); status.className = 'request-status'; status.textContent = `${language === 'fi' ? 'Tila' : 'Status'}: ${statusNames[request.status] || statusNames.new}`;
      details.append(heading, service, meta, status);

      const tools = document.createElement('div'); tools.className = 'request-tools';
      const reply = document.createElement('textarea'); reply.maxLength = 1000; reply.setAttribute('aria-label', `${language === 'fi' ? 'Vastaus asiakkaalle' : 'Reply to'} ${request.customer_name}`);
      reply.placeholder = `${language === 'fi' ? 'Kirjoita vastaus' : 'Write a reply'}…`;
      reply.value = language === 'fi' ? `Hei ${request.customer_name}! Kiitos yhteydenotostasi. ` : `Hi ${request.customer_name}! Thanks for your request. `;
      const actions = document.createElement('div'); actions.className = 'request-actions';
      const replyButton = document.createElement('button'); replyButton.type = 'button'; replyButton.className = 'request-reply'; replyButton.textContent = language === 'fi' ? 'Vastaa WhatsAppissa' : 'Reply via WhatsApp';
      replyButton.addEventListener('click', () => {
        const url = `https://wa.me/${encodeURIComponent(request.customer_phone)}?text=${encodeURIComponent(reply.value.trim())}`;
        const opened = window.open(url, '_blank', 'noopener,noreferrer');
        if (opened) setRequestFeedback('WhatsApp opened. Send the message there, then update the status here.', 'WhatsApp opened. Send the message there, then update the status here.', 'WhatsApp avattiin. Lähetä viesti siellä ja päivitä sitten tila täällä.');
      });
      const select = document.createElement('select'); select.setAttribute('aria-label', language === 'fi' ? 'Päivitä pyynnön tila' : 'Update request status');
      Object.entries(statusNames).forEach(([value, label]) => { const option = document.createElement('option'); option.value = value; option.textContent = label; select.append(option); });
      select.value = statusNames[request.status] ? request.status : 'new';
      select.addEventListener('change', async () => {
        if (pagesPreview) {
          request.status = select.value;
          localStorage.setItem('motocare-demo-requests', JSON.stringify(serviceRequests));
          card.dataset.status = request.status;
          status.textContent = `${language === 'fi' ? 'Tila' : 'Status'}: ${statusNames[request.status]}`;
          requestFeedback.textContent = requestLanguage() === 'fi' ? 'Pyynnön tila tallennettu tähän selaimeen.' : 'Request status saved in this browser.';
          return;
        }
        select.disabled = true;
        try {
          const response = await fetch(REQUESTS_API, { method: 'PATCH', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrfToken }, body: JSON.stringify({ id: request.id, status: select.value }) });
          const result = await response.json();
          if (!response.ok) throw new Error(result.error || 'Could not update request status.');
          request.status = select.value; card.dataset.status = request.status; status.textContent = `${language === 'fi' ? 'Tila' : 'Status'}: ${statusNames[request.status]}`;
          setRequestFeedback('Request status saved.', 'Request status saved.', 'Pyynnön tila tallennettu.');
        } catch { select.value = request.status; setRequestFeedback('Could not update request status.', 'Could not update request status.', 'Pyynnön tilaa ei voitu päivittää.'); }
        finally { select.disabled = false; }
      });
      actions.append(replyButton, select); tools.append(reply, actions); card.append(details, tools); fragment.append(card);
    });
    requestRoot.replaceChildren(fragment);
  }
  document.querySelector('#requests-refresh').addEventListener('click', loadServiceRequests);
  window.setInterval(() => { if (!app.hidden) loadServiceRequests(); }, 45000);

  function renderReviews() {
    const all = readReviews();
    const counts = { pending: all.filter((x) => x.status === 'pending').length, approved: all.filter((x) => x.status === 'approved').length, removed: all.filter((x) => x.status === 'removed').length };
    document.querySelector('#pending-count').textContent = counts.pending;
    document.querySelector('#tab-pending-count').textContent = counts.pending;
    document.querySelector('#tab-approved-count').textContent = counts.approved;
    document.querySelector('#tab-removed-count').textContent = counts.removed;
    const queue = document.querySelector('#review-queue'); queue.replaceChildren();
    const visible = all.filter((item) => item.status === reviewView).sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt));
    if (!visible.length) { const empty = document.createElement('div'); empty.className = 'queue-empty'; empty.innerHTML = `<strong>${reviewView === 'pending' ? 'No reviews waiting.' : reviewView === 'approved' ? 'No published reviews yet.' : 'No denied reviews.'}</strong><p>New customer reviews will appear here before they go live.</p>`; queue.append(empty); applyAdminLanguage(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en'); return; }
    visible.forEach((item) => {
      const article = document.createElement('article'); article.className = 'queue-item';
      const content = document.createElement('div'); const topline = document.createElement('div'); topline.className = 'queue-topline';
      const stars = document.createElement('span'); stars.className = 'stars'; stars.textContent = `${'★'.repeat(item.rating)}${'☆'.repeat(5 - item.rating)}`;
      const name = document.createElement('strong'); name.textContent = item.name; const date = document.createElement('time'); date.textContent = new Date(item.createdAt).toLocaleDateString(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi-FI' : 'en-GB', { year: 'numeric', month: 'short', day: 'numeric' });
      const comment = document.createElement('p'); comment.className = 'queue-comment'; comment.textContent = item.comment; topline.append(stars, name, date); content.append(topline, comment);
      const actions = document.createElement('div'); actions.className = 'queue-actions';
      if (reviewView !== 'removed') { const action = document.createElement('button'); action.className = `queue-action ${reviewView === 'pending' ? 'approve' : ''}`; action.textContent = reviewView === 'pending' ? 'Approve' : 'Unpublish'; action.addEventListener('click', () => updateReview(item.id, reviewView === 'pending' ? 'approved' : 'removed')); actions.append(action); }
      if (reviewView !== 'pending') { const deny = document.createElement('button'); deny.className = 'queue-action'; deny.textContent = reviewView === 'removed' ? 'Delete' : 'Deny'; deny.addEventListener('click', () => reviewView === 'removed' ? deleteReview(item.id) : updateReview(item.id, 'removed')); actions.append(deny); }
      article.append(content, actions); queue.append(article);
    });
    applyAdminLanguage(localStorage.getItem('motocare-admin-language') === 'fi' ? 'fi' : 'en');
  }
  function updateReview(id, status) { localStorage.setItem(REVIEWS, JSON.stringify(readReviews().map((item) => item.id === id ? { ...item, status, reviewedAt: new Date().toISOString() } : item))); renderReviews(); }
  function deleteReview(id) { localStorage.setItem(REVIEWS, JSON.stringify(readReviews().filter((item) => item.id !== id))); renderReviews(); }
  tabs.forEach((tab) => tab.addEventListener('click', () => { reviewView = tab.dataset.view; tabs.forEach((item) => { const active = item === tab; item.classList.toggle('active', active); item.setAttribute('aria-selected', String(active)); }); renderReviews(); }));
  document.querySelector('#reset-demo').addEventListener('click', () => { localStorage.setItem(REVIEWS, '[]'); renderReviews(); });
  window.addEventListener('storage', (event) => {
    if (event.key === REVIEWS) renderReviews();
    if (event.key === GALLERY) { galleryItems = readGallery(); renderGallery(); }
    if (event.key === SETTINGS) window.location.reload();
  });
})();
