// Créer des éléments flottants magiques
function createFloatingElements() {
    const container = document.getElementById('floatingElements');
    const colors = [
        'rgba(138, 43, 226, 0.08)', 
        'rgba(255, 107, 139, 0.08)', 
        'rgba(0, 206, 209, 0.08)',
        'rgba(76, 175, 80, 0.08)',
        'rgba(255, 152, 0, 0.08)'
    ];
    
    for (let i = 0; i < 20; i++) {
        const element = document.createElement('div');
        element.classList.add('floating-element');
        
        // Taille aléatoire
        const size = Math.random() * 120 + 30;
        element.style.width = `${size}px`;
        element.style.height = `${size}px`;
        
        // Position aléatoire
        element.style.left = `${Math.random() * 100}%`;
        element.style.top = `${Math.random() * 100 + 100}%`;
        
        // Couleur aléatoire
        element.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        // Animation différente pour chaque élément
        element.style.animationDuration = `${Math.random() * 40 + 20}s`;
        element.style.animationDelay = `${Math.random() * 10}s`;
        
        container.appendChild(element);
    }
}

// Éléments DOM
const countryDisplay = document.getElementById('countryDisplay');
const searchBtn = document.getElementById('searchBtn');
const countryInput = document.getElementById('countryInput');

// Pays par défaut (Japon)
const defaultCountry = "Japon";

// Charger les données du pays par défaut au chargement de la page
document.addEventListener('DOMContentLoaded', () => {
    createFloatingElements();
    fetchCountryData(defaultCountry);
    
    // Animation d'entrée pour le titre
    setTimeout(() => {
        document.querySelector('.magic-title').style.opacity = '1';
    }, 300);
});

// Écouter le clic sur le bouton de recherche
searchBtn.addEventListener('click', () => {
    const countryName = countryInput.value.trim();
    if (countryName) {
        fetchCountryData(countryName);
    } else {
        countryInput.focus();
    }
});

// Écouter la touche Entrée dans le champ de recherche
countryInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        const countryName = countryInput.value.trim();
        if (countryName) {
            fetchCountryData(countryName);
        }
    }
});

// Fonction pour récupérer les données du pays
async function fetchCountryData(countryName) {
    // Afficher un indicateur de chargement
    countryDisplay.innerHTML = `
        <div class="loading">
            <div class="magic-spinner"></div>
            <p>La magie opère... Recherche d'informations sur ${countryName}</p>
            <p><small>Chargement des données magiques...</small></p>
        </div>
    `;

    try {
        const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}`);
        
        if (!response.ok) {
            throw new Error(`Erreur ${response.status}: ${response.statusText}`);
        }
        
        const data = await response.json();
        
        // L'API retourne un tableau, nous prenons le premier élément
        const country = data[0];
        
        // Afficher les données du pays
        displayCountryData(country);
    } catch (error) {
        console.error('Erreur:', error);
        countryDisplay.innerHTML = `
            <div class="error-message">
                <i class="fas fa-exclamation-triangle fa-2x"></i>
                <h3>La magie a échoué !</h3>
                <p>Impossible de trouver des informations pour "${countryName}".</p>
                <p>Vérifiez l'orthographe ou essayez un autre pays.</p>
            </div>
        `;
    }
}

// Fonction pour afficher les données du pays
function displayCountryData(country) {
    const {
        name,
        capital,
        region,
        subregion,
        flags,
        population,
        area,
        currencies,
        languages,
        maps,
        timezones,
        continents,
        car,
        startOfWeek,
        independent
    } = country;

    // Formater les données
    const formattedPopulation = population.toLocaleString('fr-FR');
    const formattedArea = area ? `${area.toLocaleString('fr-FR')} km²` : 'Non disponible';
    const currencyNames = currencies ? Object.values(currencies).map(c => `${c.name} (${c.symbol || 'N/A'})`).join(', ') : 'Non disponible';
    const languageNames = languages ? Object.values(languages).join(', ') : 'Non disponible';
    const timezoneList = timezones ? timezones.slice(0, 3).join(', ') + (timezones.length > 3 ? '...' : '') : 'Non disponible';
    const drivingSide = car ? `${car.side} (${car.signs ? car.signs.join(', ') : 'N/A'})` : 'Non disponible';
    const continentList = continents ? continents.join(', ') : 'Non disponible';
    const independenceStatus = independent ? 'Oui' : 'Non';

    // Créer l'affichage du pays
    countryDisplay.innerHTML = `
        <div class="country-card">
            <div class="country-header">
                <div class="flag">${flags.emoji}</div>
                <div class="country-name-section">
                    <div class="country-name">${name.common}</div>
                    <div class="country-official-name">${name.official}</div>
                </div>
            </div>
            
            <div class="info-sections">
                <div class="info-section">
                    <h3 class="section-title"><i class="fas fa-info-circle"></i> Informations Générales</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-landmark"></i> Capitale</span>
                            <span class="info-value">${capital ? capital[0] : 'Non disponible'}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-globe-americas"></i> Continent</span>
                            <span class="info-value">${continentList}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-map-marker-alt"></i> Région</span>
                            <span class="info-value">${region}${subregion ? ` (${subregion})` : ''}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-calendar-week"></i> Début de semaine</span>
                            <span class="info-value">${startOfWeek ? startOfWeek.charAt(0).toUpperCase() + startOfWeek.slice(1) : 'Non disponible'}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-flag"></i> Indépendant</span>
                            <span class="info-value">${independenceStatus}</span>
                        </div>
                    </div>
                </div>
                
                <div class="info-section">
                    <h3 class="section-title"><i class="fas fa-chart-bar"></i> Démographie</h3>
                    <div class="info-grid">
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-users"></i> Population</span>
                            <span class="info-value">${formattedPopulation}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-ruler-combined"></i> Superficie</span>
                            <span class="info-value">${formattedArea}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-language"></i> Langues</span>
                            <span class="info-value">${languageNames}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-money-bill-wave"></i> Devises</span>
                            <span class="info-value">${currencyNames}</span>
                        </div>
                        <div class="info-item">
                            <span class="info-label"><i class="fas fa-clock"></i> Fuseaux horaires</span>
                            <span class="info-value">${timezoneList}</span>
                        </div>
                    </div>
                </div>
            </div>
        </div>
        
        <div class="details-card">
            <div class="map-container">
                <iframe 
                    src="https://www.google.com/maps/embed/v1/place?key=AIzaSyBFw0Qbyq9zTFTd-tUY6dZWTgaQzuU17R8&q=${name.common}" 
                    width="100%" 
                    height="100%" 
                    style="border:0;" 
                    allowfullscreen="" 
                    loading="lazy" 
                    referrerpolicy="no-referrer-when-downgrade">
                </iframe>
            </div>
            
            <div class="additional-info">
                <h3 class="section-title"><i class="fas fa-star"></i> Faits Rapides</h3>
                <div class="quick-facts">
                    <div class="fact-item">
                        <div class="fact-value">${flags.emoji}</div>
                        <div class="fact-label">Drapeau</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-value">${population > 1000000 ? (population / 1000000).toFixed(1) + 'M' : population.toLocaleString('fr-FR')}</div>
                        <div class="fact-label">Habitants</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-value">${languages ? Object.keys(languages).length : '0'}</div>
                        <div class="fact-label">Langues</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-value">${currencies ? Object.keys(currencies).length : '0'}</div>
                        <div class="fact-label">Devises</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-value">${timezones ? timezones.length : '0'}</div>
                        <div class="fact-label">Fuseaux</div>
                    </div>
                    <div class="fact-item">
                        <div class="fact-value">${drivingSide.split(' ')[0]}</div>
                        <div class="fact-label">Conduite</div>
                    </div>
                </div>
            </div>
        </div>
    `;
}