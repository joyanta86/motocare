(() => {
  const form = document.querySelector('#booking-form');
  const dateInput = document.querySelector('#date');
  const error = document.querySelector('#form-error');
  const nav = document.querySelector('.main-nav');
  const menuToggle = document.querySelector('.menu-toggle');
  const whatsappNumber = '358442465036'; // Demo default from the English contact number on the current site.
  const pagesPreview = location.hostname.toLowerCase().endsWith('github.io');
  if (pagesPreview) {
    const helper = document.querySelector('.form-help');
    if (helper) helper.textContent = document.documentElement.lang === 'fi'
      ? 'Esikatselu: pyyntö tallentuu vain tähän selaimeen. WhatsApp avautuu; lähetä viesti siellä vain, jos haluat tehdä oikean varauksen.'
      : 'Preview only: requests stay in this browser. WhatsApp opens; send there only if you intend to make a real booking.';
  }

  function renderGallery() {
    const root = document.querySelector('#public-gallery');
    if (!root) return;
    const defaults = [
      { id: 'moto-photo-01', src: 'Photos/WhatsApp Image 2026-12-05 at 20.45.20.jpeg', altEn: 'Motocare technician changing a Jaguar tire outdoors', altFi: 'Motocaren asentaja vaihtaa Jaguarin rengasta ulkona', captionEn: 'On-site tire change', captionFi: 'Renkaanvaihto asiakkaan luona' },
      { id: 'moto-photo-02', src: 'Photos/WhatsApp Image 2026-12-05 at 20.45.49.jpeg', altEn: 'Motocare technician working on a Toyota wheel', altFi: 'Motocaren asentaja työskentelee Toyotan renkaan parissa', captionEn: 'Seasonal wheel swap', captionFi: 'Kausirenkaiden vaihto' },
      { id: 'moto-photo-03', src: 'Photos/WhatsApp Image 2026-12-05 at 20.46.10.jpeg', altEn: 'Motocare technician checking under a car hood', altFi: 'Motocaren asentaja tarkistaa auton konepellin alta', captionEn: 'A quick under-hood check', captionFi: 'Nopea tarkistus konepellin alta' }
    ];
    let photos = defaults;
    try {
      const saved = localStorage.getItem('motocare-gallery');
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed)) photos = parsed.filter((photo) => photo && typeof photo.src === 'string' && (photo.src.startsWith('Photos/') || /^data:image\/(jpeg|png|webp);base64,/i.test(photo.src)));
      }
    } catch {}
    const language = document.documentElement.lang === 'fi' ? 'fi' : 'en';
    root.replaceChildren(...photos.map((photo, index) => {
      const figure = document.createElement('figure'); figure.className = `gallery-item gallery-item-${(index % 3) + 1}`;
      const img = document.createElement('img'); img.src = photo.src; img.alt = language === 'fi' ? photo.altFi : photo.altEn; img.loading = 'lazy';
      const caption = document.createElement('figcaption'); caption.textContent = language === 'fi' ? photo.captionFi : photo.captionEn;
      figure.append(img, caption); return figure;
    }));
  }
  renderGallery();

  function applyAdminSettings() {
    let settings;
    try { settings = JSON.parse(localStorage.getItem('motocare-site-settings') || 'null'); } catch { return; }
    if (!settings || typeof settings !== 'object') return;
    const language = document.documentElement.lang === 'fi' ? 'fi' : 'en';
    const services = (Array.isArray(settings.services) ? settings.services : []).filter((service) => service && typeof service === 'object' && service.visible !== false && service.en && service.fi && service.descEn && service.descFi);
    if (Array.isArray(settings.services)) {
      const list = document.querySelector('.service-list');
      list.replaceChildren(...services.map((service, index) => {
        const row = document.createElement('article'); row.className = 'service-row';
        const number = document.createElement('span'); number.className = 'service-index'; number.textContent = String(index + 1).padStart(2, '0');
        const main = document.createElement('div'); main.className = 'service-main';
        const title = document.createElement('h3'); title.dataset.copyEn = service.en; title.dataset.copyFi = service.fi; title.textContent = service[language] || service.en;
        const desc = document.createElement('p'); desc.dataset.copyEn = service.descEn; desc.dataset.copyFi = service.descFi; desc.textContent = service[`desc${language === 'fi' ? 'Fi' : 'En'}`] || service.descEn;
        main.append(title, desc);
        const tag = document.createElement('span'); tag.className = 'service-tag'; tag.dataset.copyEn = service.tagEn; tag.dataset.copyFi = service.tagFi; tag.textContent = language === 'fi' ? service.tagFi : service.tagEn;
        const priceEn = service.priceEn || 'Ask for quote'; const priceFi = service.priceFi || 'Pyydä tarjous';
        const price = document.createElement('strong'); price.className = /\d/.test(priceEn + priceFi) ? 'service-price' : 'service-price is-quote'; price.dataset.copyEn = priceEn; price.dataset.copyFi = priceFi; price.textContent = language === 'fi' ? priceFi : priceEn;
        const link = document.createElement('a'); link.className = 'row-arrow'; link.href = '#appointment'; link.setAttribute('aria-label', `Book ${service.en}`); link.textContent = '↗';
        row.append(number, main, tag, price, link); return row;
      }));
      const select = document.querySelector('#service');
      const options = services.map((service) => { const option = document.createElement('option'); option.value = service.en; option.dataset.copyEn = service.en; option.dataset.copyFi = service.fi; option.textContent = service[language] || service.en; return option; });
      if (!options.length) { const unavailable = document.createElement('option'); unavailable.value = ''; unavailable.disabled = true; unavailable.selected = true; unavailable.textContent = language === 'fi' ? 'Ei palveluita saatavilla' : 'No services available'; options.push(unavailable); }
      select.replaceChildren(...options);
      if (!services.length) { const empty = document.createElement('p'); empty.className = 'service-empty'; empty.dataset.copyEn = 'Services are not available right now. Please contact us.'; empty.dataset.copyFi = 'Palvelut eivät ole juuri nyt varattavissa. Ota meihin yhteyttä.'; empty.textContent = language === 'fi' ? empty.dataset.copyFi : empty.dataset.copyEn; list.append(empty); }
    }
    if (settings.business) {
      const b = settings.business;
      const blocks = document.querySelectorAll('.location-info .info-block');
      if (blocks[0]) { blocks[0].querySelector('strong').textContent = b.address; blocks[0].querySelectorAll('span')[1].textContent = b.city; }
      if (blocks[1]) {
        const hours = blocks[1].querySelector('strong');
        hours.dataset.en = b.hoursEn; hours.dataset.fi = b.hoursFi;
        hours.textContent = language === 'fi' ? b.hoursFi : b.hoursEn;
        const sunday = blocks[1].querySelectorAll('span')[1];
        sunday.dataset.en = b.hoursSunEn || 'Sunday · Closed'; sunday.dataset.fi = b.hoursSunFi || 'Sunnuntai · Suljettu';
        sunday.textContent = language === 'fi' ? sunday.dataset.fi : sunday.dataset.en;
      }
      const toplineHours = document.querySelector('.topline span[data-en][data-fi]:nth-child(2)');
      if (toplineHours) { toplineHours.dataset.en = b.hoursEn; toplineHours.dataset.fi = b.hoursFi; toplineHours.textContent = language === 'fi' ? b.hoursFi : b.hoursEn; }
      document.querySelectorAll('.footer-contact a')[0].textContent = b.phone;
      document.querySelectorAll('.footer-contact a')[0].href = `tel:${b.phone.replace(/[^+\d]/g, '')}`;
      document.querySelectorAll('.footer-contact a')[1].textContent = b.email;
      document.querySelectorAll('.footer-contact a')[1].href = `mailto:${b.email}`;
      document.querySelector('.footer-address').textContent = `${b.address}, ${b.city}`;
      const mapLink = document.querySelector('.location-head .button-outline');
      let safeMapUrl = 'https://maps.google.com/?q=Pateniemenranta+3,+90800+Oulu';
      try { const candidate = new URL(b.mapsUrl); if (candidate.protocol === 'https:' && ['maps.google.com', 'google.com', 'www.google.com'].includes(candidate.hostname)) safeMapUrl = candidate.href; } catch {}
      mapLink.href = safeMapUrl;
      document.querySelector('.map-overlay-link').href = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${b.address}, ${b.city}`)}`;
      const map = document.querySelector('.map-panel iframe'); map.src = `https://maps.google.com/maps?q=${encodeURIComponent(`${b.address}, ${b.city}`)}&z=14&output=embed`;
    }
    const offer = settings.offers || {};
    if (offer.tickerEnabled && (offer.tickerEn || offer.tickerFi)) {
      const ticker = document.createElement('div'); ticker.className = 'offer-ticker';
      const track = document.createElement('div'); track.className = 'ticker-track';
      for (let copy = 0; copy < 2; copy += 1) [offer.tickerEn, offer.tickerFi].forEach((message) => { const item = document.createElement('span'); item.textContent = message || ''; track.append(item); const mark = document.createElement('span'); mark.setAttribute('aria-hidden', 'true'); mark.textContent = '✳'; track.append(mark); });
      ticker.append(track);
      document.querySelector('.site-header').after(ticker);
    }
    if (offer.popupEnabled && !sessionStorage.getItem('motocare-offer-dismissed')) {
      const overlay = document.createElement('div'); overlay.className = 'offer-overlay';
      const dialog = document.createElement('section'); dialog.className = 'offer-dialog'; dialog.setAttribute('role', 'dialog'); dialog.setAttribute('aria-modal', 'true'); dialog.setAttribute('aria-label', offer.popupTitleEn || 'Motocare offer');
      dialog.tabIndex = -1;
      const close = document.createElement('button'); close.className = 'offer-close'; close.type = 'button'; close.setAttribute('aria-label', 'Close offer'); close.textContent = '×';
      const flag = document.createElement('p'); flag.className = 'eyebrow'; flag.textContent = 'MOTOCARE · A LITTLE EXTRA';
      const title = document.createElement('h2'); title.textContent = language === 'fi' ? (offer.popupTitleFi || '') : (offer.popupTitleEn || '');
      const body = document.createElement('p'); body.textContent = language === 'fi' ? (offer.popupTextFi || '') : (offer.popupTextEn || '');
      const cta = document.createElement('a'); cta.className = 'button button-orange'; cta.href = '#appointment'; cta.textContent = language === 'fi' ? (offer.popupCtaFi || 'Varaa aika') : (offer.popupCtaEn || 'Book a time');
      const dismiss = () => { sessionStorage.setItem('motocare-offer-dismissed', 'yes'); overlay.remove(); };
      close.addEventListener('click', dismiss); cta.addEventListener('click', dismiss); overlay.addEventListener('click', (event) => { if (event.target === overlay) dismiss(); });
      dialog.addEventListener('keydown', (event) => {
        if (event.key === 'Escape') { dismiss(); return; }
        if (event.key !== 'Tab') return;
        const controls = [...dialog.querySelectorAll('a[href],button:not([disabled])')];
        const first = controls[0], last = controls[controls.length - 1];
        if (event.shiftKey && document.activeElement === first) { event.preventDefault(); last.focus(); }
        else if (!event.shiftKey && document.activeElement === last) { event.preventDefault(); first.focus(); }
      });
      dialog.append(close, flag, title, body, cta); overlay.append(dialog); document.body.append(overlay);
      close.focus();
    }
  }
  applyAdminSettings();
  document.querySelectorAll('.service-row').forEach((row) => {
    if (row.querySelector('.service-price')) return;
    const price = document.createElement('strong'); price.className = 'service-price is-quote';
    price.dataset.copyEn = 'Ask for quote'; price.dataset.copyFi = 'Pyydä tarjous';
    price.textContent = document.documentElement.lang === 'fi' ? price.dataset.copyFi : price.dataset.copyEn;
    row.querySelector('.row-arrow')?.before(price);
  });

  const today = new Date();
  const localToday = new Date(today.getTime() - today.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
  dateInput.min = localToday;

  function setLanguage(language) {
    document.documentElement.lang = language;
    if (pagesPreview) {
      const helper = document.querySelector('.form-help');
      if (helper) helper.textContent = language === 'fi'
        ? 'Esikatselu: pyyntö tallentuu vain tähän selaimeen. WhatsApp avautuu; lähetä viesti siellä vain, jos haluat tehdä oikean varauksen.'
        : 'Preview only: requests stay in this browser. WhatsApp opens; send there only if you intend to make a real booking.';
    }
    document.querySelectorAll('[data-en][data-fi]').forEach((node) => {
      node.innerHTML = node.dataset[language];
    });
    document.querySelectorAll('[data-copy-en][data-copy-fi]').forEach((node) => {
      node.textContent = node.dataset[`copy${language.toUpperCase()}`];
    });
    document.querySelectorAll('[data-placeholder-en][data-placeholder-fi]').forEach((node) => {
      node.placeholder = node.dataset[`placeholder${language.toUpperCase()}`];
    });
    renderGallery();
    document.querySelectorAll('.lang').forEach((button) => {
      const active = button.dataset.lang === language;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    document.title = language === 'fi' ? 'Motocare — Rengaspalvelu Oulussa' : 'Motocare — Tire service in Oulu';
    try { localStorage.setItem('motocare-language', language); } catch {}
  }

  document.querySelectorAll('.lang').forEach((button) => button.addEventListener('click', () => setLanguage(button.dataset.lang)));
  try {
    const saved = localStorage.getItem('motocare-language');
    if (saved === 'fi') setLanguage('fi');
  } catch {}

  menuToggle.addEventListener('click', () => {
    const isOpen = menuToggle.getAttribute('aria-expanded') === 'true';
    menuToggle.setAttribute('aria-expanded', String(!isOpen));
    nav.classList.toggle('open', !isOpen);
  });
  nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
    nav.classList.remove('open');
    menuToggle.setAttribute('aria-expanded', 'false');
  }));

  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    error.hidden = true;
    const notice = document.querySelector('#booking-notice');
    notice.hidden = true;
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const language = document.documentElement.lang;
    const date = new Date(`${data.get('date')}T12:00:00`).toLocaleDateString(language === 'fi' ? 'fi-FI' : 'en-GB', {
      weekday: 'short', year: 'numeric', month: 'short', day: 'numeric'
    });
    const labels = language === 'fi'
      ? { title: 'Hei Motocare! Haluaisin varata ajan:', name: 'Nimi', service: 'Palvelu', date: 'Päivä', time: 'Aika', phone: 'Puhelin' }
      : { title: 'Hi Motocare! I’d like to book an appointment:', name: 'Name', service: 'Service', date: 'Date', time: 'Time', phone: 'Phone' };
    const message = [labels.title, '', `${labels.name}: ${data.get('name')}`, `${labels.service}: ${data.get('service')}`, `${labels.date}: ${date}`, `${labels.time}: ${data.get('time')}`, data.get('phone') ? `${labels.phone}: ${data.get('phone')}` : ''].filter(Boolean).join('\n');
    const submit = form.querySelector('[type="submit"]');
    const whatsappTab = window.open('about:blank', '_blank');
    if (!whatsappTab) {
      error.textContent = language === 'fi' ? 'Salli ponnahdusikkuna, jotta WhatsApp voi avautua, ja yritä uudelleen.' : 'Allow the WhatsApp tab to open, then try again.';
      error.hidden = false;
      return;
    }
    whatsappTab.opener = null;
    submit.disabled = true;
    let businessWhatsapp = whatsappNumber;
    try { businessWhatsapp = (JSON.parse(localStorage.getItem('motocare-site-settings') || '{}').business?.whatsapp || whatsappNumber).replace(/\D/g, '') || whatsappNumber; } catch {}
    const url = `https://wa.me/${businessWhatsapp}?text=${encodeURIComponent(message)}`;
    if (pagesPreview) {
      try {
        const saved = JSON.parse(localStorage.getItem('motocare-demo-requests') || '[]');
        const phone = String(data.get('phone')).replace(/\D/g, '').replace(/^0/, '358');
        saved.unshift({ id: globalThis.crypto?.randomUUID?.() || `demo-${Date.now()}`, customer_name: String(data.get('name')).trim(), customer_phone: phone, service_name: String(data.get('service')), requested_date: String(data.get('date')), requested_time: String(data.get('time')), language, status: 'new', created_at: new Date().toISOString() });
        localStorage.setItem('motocare-demo-requests', JSON.stringify(saved.slice(0, 100)));
        form.reset();
        notice.textContent = language === 'fi' ? 'Esikatselupyyntö tallennettiin tähän selaimeen. Lähetä WhatsApp-viesti vain, jos tämä on oikea varaus.' : 'Preview request saved in this browser. Send the WhatsApp message only if this is a real booking.';
        notice.hidden = false;
        whatsappTab.location.replace(url);
      } catch {
        whatsappTab.close();
        error.textContent = language === 'fi' ? 'Esikatselupyyntöä ei voitu tallentaa tähän selaimeen.' : 'Could not save this preview request in the browser.';
        error.hidden = false;
      } finally { submit.disabled = false; }
      return;
    }
    try {
      const response = await fetch('api/requests.php', { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', Accept: 'application/json' }, body: JSON.stringify({ name: String(data.get('name')).trim(), phone: String(data.get('phone')).trim(), service: String(data.get('service')), date: String(data.get('date')), time: String(data.get('time')), language, consent: data.get('consent') === 'on', website: String(data.get('website') || '') }) });
      const result = await response.json();
      if (!response.ok || !result.ok) throw new Error(result.error || 'Could not save your request.');
      form.reset();
      notice.textContent = language === 'fi' ? 'Pyyntö tallennettiin. Lähetä vielä viesti avautuvassa WhatsAppissa.' : 'Request saved. Please send the message in the WhatsApp tab that opened.';
      notice.hidden = false;
      whatsappTab.location.replace(url);
    } catch (reason) {
      whatsappTab.close();
      error.textContent = language === 'fi' ? 'Pyyntöä ei voitu tallentaa. Yritä hetken kuluttua uudelleen tai soita meille.' : 'We could not save the request. Please try again shortly or call us.';
      error.hidden = false;
      console.error('Booking request could not be saved:', reason);
    } finally { submit.disabled = false; }
  });

  const reviewForm = document.querySelector('#review-form');
  const reviewNotice = document.querySelector('#review-notice');
  const approvedReviews = document.querySelector('#approved-reviews');
  const reviewStorageKey = 'motocare-reviews';

  function readReviews() {
    try { const items = JSON.parse(localStorage.getItem(reviewStorageKey) || '[]'); return Array.isArray(items) ? items.filter((review) => review && review.status && typeof review.comment === 'string') : []; }
    catch { return []; }
  }

  function renderApprovedReviews() {
    const approved = readReviews().filter((review) => review.status === 'approved');
    if (!approved.length) return;
    approvedReviews.className = 'approved-list';
    approvedReviews.replaceChildren();
    approved.forEach((review) => {
      const card = document.createElement('article');
      card.className = 'approved-card';
      const stars = document.createElement('div');
      stars.className = 'stars';
      stars.textContent = `${'★'.repeat(review.rating)}${'☆'.repeat(5 - review.rating)}`;
      const comment = document.createElement('p');
      comment.textContent = review.comment;
      const byline = document.createElement('div');
      const author = document.createElement('strong');
      author.textContent = review.name;
      const when = document.createElement('time');
      when.dateTime = review.createdAt;
      when.textContent = new Date(review.createdAt).toLocaleDateString(document.documentElement.lang === 'fi' ? 'fi-FI' : 'en-GB', { year: 'numeric', month: 'short' });
      byline.append(author, when);
      card.append(stars, comment, byline);
      approvedReviews.append(card);
    });
  }

  renderApprovedReviews();
  window.addEventListener('storage', (event) => {
    if (event.key === reviewStorageKey) renderApprovedReviews();
    if (event.key === 'motocare-gallery') renderGallery();
    if (event.key === 'motocare-site-settings') window.location.reload();
  });
  reviewForm.addEventListener('submit', (event) => {
    event.preventDefault();
    if (!reviewForm.reportValidity()) return;
    const data = new FormData(reviewForm);
    const reviews = readReviews();
    reviews.push({
      id: globalThis.crypto?.randomUUID?.() || `review-${Date.now()}-${Math.random().toString(36).slice(2)}`,
      name: String(data.get('reviewer')).trim(),
      rating: Number(data.get('rating')),
      comment: String(data.get('comment')).trim(),
      createdAt: new Date().toISOString(),
      status: 'pending'
    });
    try {
      localStorage.setItem(reviewStorageKey, JSON.stringify(reviews));
      reviewForm.reset();
      reviewNotice.textContent = document.documentElement.lang === 'fi'
        ? 'Kiitos! Arvostelusi on lähetetty tarkistettavaksi. Se julkaistaan hyväksynnän jälkeen.'
        : 'Thanks! Your review is waiting for approval. It will appear here after the Motocare team approves it.';
      reviewNotice.hidden = false;
    } catch {
      reviewNotice.textContent = document.documentElement.lang === 'fi'
        ? 'Tallennus ei onnistunut tällä laitteella. Yritä uudelleen.'
        : 'Could not save your review on this device. Please try again.';
      reviewNotice.hidden = false;
    }
  });
})();
