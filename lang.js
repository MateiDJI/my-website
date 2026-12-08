// Language switch (EN / RO / DE) and video autoplay fallback.
// English is the text in the HTML; data-ro and data-de hold the translations.
(function () {
    var items = document.querySelectorAll('[data-ro]');
    var buttons = document.querySelectorAll('.lang-switch button');

    items.forEach(function (el) { el.dataset.en = el.innerHTML; });

    function setLanguage(lang) {
        if (['en', 'ro', 'de'].indexOf(lang) === -1) lang = 'en';
        items.forEach(function (el) { el.innerHTML = el.dataset[lang] || el.dataset.en; });
        buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.lang === lang)); });
        document.documentElement.lang = lang;
    }

    var saved = 'en';
    try { saved = localStorage.getItem('lang') || 'en'; } catch (e) {}
    setLanguage(saved);

    buttons.forEach(function (b) {
        b.addEventListener('click', function () {
            setLanguage(b.dataset.lang);
            try { localStorage.setItem('lang', b.dataset.lang); } catch (e) {}
        });
    });

    // Footer for every page: edit this one line to change it everywhere. The year updates by itself.
    var footerText = '\u00A9 ' + new Date().getFullYear() + ' MateiDJI';
    document.querySelectorAll('footer p').forEach(function (el) { el.textContent = footerText; });

    // Some phones (for example in battery saver) block autoplay: start on first tap.
    var video = document.querySelector('.video-background');
    if (video) {
        video.muted = true;
        var start = function () { var p = video.play(); if (p) p.catch(function () {}); };
        start();
        document.addEventListener('pointerup', start, { once: true });
    }
})();
