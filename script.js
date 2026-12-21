window.dataLayer = window.dataLayer || [];

document.querySelectorAll('[data-cta-location]').forEach(link => {
    link.addEventListener('click', () => {
        window.dataLayer.push({
            event: 'cta_click',
            cta_location: link.dataset.ctaLocation
        });
    });
});

const form = document.getElementById('lead-form');
const button = document.getElementById('submit-button');
const message = document.getElementById('form-message');
let completed = false;

form.addEventListener('input', () => {
    window.dataLayer.push({ event: 'form_start', form_id: form.id });
}, { once: true });

function validateForm() {
    const errors = {
        email: 'Wpisz poprawny adres e-mail, np. jan@example.com.',
        date: 'Wybierz prawidłowy termin kontaktu.',
        interest: 'Wybierz rodzaj nieruchomości.'
    };
    for (const field of form.querySelectorAll('[required]')) {
        if (!field.checkValidity()) {
            message.className = 'form-error';
            message.textContent = errors[field.id];
            field.focus();
            return false;
        }
    }
    return true;
}

form.addEventListener('submit', event => {
    event.preventDefault();
    if (completed || !validateForm()) return;

    // Symulacja. W prawdziwym formularzu ten etap wymaga potwierdzenia serwera.
    completed = true;
    button.disabled = true;
    message.className = 'form-success';
    message.textContent = 'Demonstracja zakończona — dane nie zostały wysłane';
    window.dataLayer.push({ event: 'lead_success', form_id: form.id });
});

// Aktywuj dopiero po podłączeniu obsługi formularza.
button.disabled = false;

// Obsługa ustawień prywatności Cookiebot

(() => {

    const keys = [
        'preferences',
        'statistics',
        'marketing'
    ];

    let previous;
    let reloading = false;

    function checkConsent() {

        const consent = window.Cookiebot?.consent;

        if (!consent || reloading) return;

        // Pobranie aktualnego stanu zgód
        const current = keys.map(key => consent[key]);

        if (current.some(value =>
            typeof value !== 'boolean'
        )) return;

        // Sprawdzenie, czy cofnięto wcześniejszą zgodę
        const revoked = previous?.some(
            (was, i) => was && !current[i]
        );

        // Zapamiętanie nowego stanu
        previous = current;

        // Odświeżenie wyłącznie po cofnięciu zgody
        if (revoked) {
            reloading = true;
            window.location.reload();
        }
    }

    // Nasłuchiwanie zdarzenia Cookiebot
    window.addEventListener(
        'CookiebotOnConsentReady',
        checkConsent
    );

    // Odczyt stanu, jeśli Cookiebot jest już gotowy
    checkConsent();

    // Ponowne otwarcie banera
    document.getElementById('privacy-settings').onclick = () => {

        if (typeof window.Cookiebot?.renew === 'function') {
            window.Cookiebot.renew();
        } else {
            alert(
                'Panel zgód jest niedostępny. ' +
                'Spróbuj ponownie za chwilę.'
            );
        }
    };

})();