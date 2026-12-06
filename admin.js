(() => {
  const SETTINGS = 'motocare-site-settings';
  const REVIEWS = 'motocare-reviews';
  const GALLERY = 'motocare-gallery';
  const USER = 'motocareadmin';
  const PASS = 'Motocare2026!';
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
  document.querySelectorAll('[data-admin-lang]').forEach((button) => button.addEventListener('click', () => applyAdminLanguage(button.dataset.adminLang)));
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
  const sessionKey = 'motocare-admin-session';
  function showApp(authorized) { login.hidden = authorized; app.hidden = !authorized; if (authorized) { fillForms(); renderServices(); renderGallery(); renderReviews(); } }
  showApp(sessionStorage.getItem(sessionKey) === 'yes');
  loginForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const data = new FormData(loginForm);
    const valid = data.get('username') === USER && data.get('password') === PASS;
    document.querySelector('#login-error').hidden = valid;
    if (valid) { sessionStorage.setItem(sessionKey, 'yes'); showApp(true); }
  });
  document.querySelector('#logout').addEventListener('click', () => { sessionStorage.removeItem(sessionKey); showApp(false); });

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
