class GlobalExplorer {
    constructor() {
        this.totalSearches = 0;
        this.currentCountry = null;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.updateStats();
        this.setupNavigation();
    }

    setupEventListeners() {
        // Recherche avec Enter
        document.getElementById('countrySearch').addEventListener('keypress', (e) => {
            if (e.key === 'Enter') {
                this.searchCountry();
            }
        });

        // Effacer la recherche
        document.getElementById('clearSearch').addEventListener('click', () => {
            this.clearSearch();
        });

        // Recherche en temps réel
        document.getElementById('countrySearch').addEventListener('input', (e) => {
            this.handleSearchInput(e.target.value);
        });
    }

    setupNavigation() {
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.addEventListener('click', (e) => {
                this.switchSection(e.target.dataset.section);
            });
        });
    }

    switchSection(sectionId) {
        // Mettre à jour la navigation
        document.querySelectorAll('.nav-btn').forEach(btn => {
            btn.classList.remove('active');
        });
        document.querySelector(`[data-section="${sectionId}"]`).classList.add('active');

        // Afficher la section correspondante
        document.querySelectorAll('.content-section').forEach(section => {
            section.classList.remove('active');
        });
        document.getElementById(sectionId).classList.add('active');
    }

    async searchCountry() {
        const searchInput = document.getElementById('countrySearch');
        const countryName = searchInput.value.trim();

        if (!countryName) {
            this.showError('Veuillez entrer le nom d\'un pays');
            return;
        }

        this.showLoading();
        this.totalSearches++;

        try {
            const response = await fetch(`https://restcountries.com/v3.1/name/${countryName}?fullText=true`);
            
            if (!response.ok) {
                throw new Error('Pays non trouvé');
            }

            const data = await response.json();
            this.currentCountry = data[0];
            this.displayCountryData(this.currentCountry);
            
        } catch (error) {
            this.showError(`Aucun résultat trouvé pour "${countryName}". Vérifiez l'orthographe ou essayez le nom en anglais.`);
        }

        this.updateStats();
    }

    displayCountryData(country) {
        const resultsContainer = document.getElementById('resultsContainer');
        
        const currency = country.currencies ? Object.values(country.currencies)[0] : null;
        const languages = country.languages ? Object.values(country.languages).join(', ') : 'Non spécifié';
        const timezones = country.timezones ? country.timezones.slice(0, 3).join(', ') : 'Non spécifié';

        resultsContainer.innerHTML = `
            <div class="country-results">
                <div class="country-header">
                    <img src="${country.flags.png}" 
                         alt="Drapeau de ${country.name.common}" 
                         class="country-flag">
                    <div class="country-basic-info">
                        <h2>${country.name.common}</h2>
                        <p><strong>Nom officiel:</strong> ${country.name.official}</p>
                        <p><strong>Capitale:</strong> ${country.capital ? country.capital[0] : 'Non spécifié'}</p>
                        <p><strong>Continent:</strong> ${country.region} • ${country.subregion || ''}</p>
                    </div>
                </div>

                <div class="country-details">
                    <div class="detail-section">
                        <h3>🗺️ Géographie</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <span class="detail-label">Superficie</span>
                                <span class="detail-value">${country.area ? country.area.toLocaleString() + ' km²' : 'Non disponible'}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Population</span>
                                <span class="detail-value">${country.population.toLocaleString()} habitants</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Coordonnées</span>
                                <span class="detail-value">${country.latlng ? country.latlng.join(', ') : 'Non disponible'}</span>
                            </div>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h3>👥 Démographie</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <span class="detail-label">Langues</span>
                                <span class="detail-value">${languages}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Fuseaux horaires</span>
                                <span class="detail-value">${timezones}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Conduite</span>
                                <span class="detail-value">${country.car?.side ? country.car.side + ' côté' : 'Non spécifié'}</span>
                            </div>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h3>💹 Économie</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <span class="detail-label">Monnaie</span>
                                <span class="detail-value">${currency ? `${currency.name} (${currency.symbol || ''})` : 'Non spécifié'}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Indicatif</span>
                                <span class="detail-value">${country.idd?.root || ''}${country.idd?.suffixes?.[0] || ''}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Code pays</span>
                                <span class="detail-value">${country.cca2}</span>
                            </div>
                        </div>
                    </div>

                    <div class="detail-section">
                        <h3>🏛️ Politique</h3>
                        <div class="detail-grid">
                            <div class="detail-item">
                                <span class="detail-label">Statut</span>
                                <span class="detail-value">${country.independent ? 'Indépendant' : 'Territoire'}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Membre ONU</span>
                                <span class="detail-value">${country.unMember ? 'Oui' : 'Non'}</span>
                            </div>
                            <div class="detail-item">
                                <span class="detail-label">Accès maritime</span>
                                <span class="detail-value">${country.landlocked ? 'Non' : 'Oui'}</span>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    quickSearch(countryName) {
        document.getElementById('countrySearch').value = countryName;
        this.searchCountry();
    }

    clearSearch() {
        document.getElementById('countrySearch').value = '';
        this.showWelcomeState();
    }

    showLoading() {
        const resultsContainer = document.getElementById('resultsContainer');
        resultsContainer.innerHTML = `
            <div class="loading-state">
                <div class="loading-spinner"></div>
                <p>Recherche des données en cours...</p>
            </div>
        `;
    }

    showError(message) {
        const resultsContainer = document.getElementById('resultsContainer');
        resultsContainer.innerHTML = `
            <div class="error-state">
                <div class="error-icon">⚠️</div>
                <h3>Aucun résultat</h3>
                <p>${message}</p>
                <button class="search-btn" onclick="globalExplorer.clearSearch()" style="margin-top: 1rem;">
                    Nouvelle recherche
                </button>
            </div>
        `;
    }

    showWelcomeState() {
        const resultsContainer = document.getElementById('resultsContainer');
        resultsContainer.innerHTML = `
            <div class="welcome-state">
                <div class="welcome-content">
                    <div class="welcome-icon">🌐</div>
                    <h3>Bienvenue sur GlobalExplorer</h3>
                    <p>Sélectionnez un pays pour découvrir ses caractéristiques géographiques, démographiques et économiques.</p>
                    <div class="feature-grid">
                        <div class="feature-card">
                            <div class="feature-icon">🗺️</div>
                            <h4>Géographie</h4>
                            <p>Localisation, superficie, climat</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">👥</div>
                            <h4>Démographie</h4>
                            <p>Population, langues, culture</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">💹</div>
                            <h4>Économie</h4>
                            <p>Monnaie, PIB, développement</p>
                        </div>
                        <div class="feature-card">
                            <div class="feature-icon">🏛️</div>
                            <h4>Politique</h4>
                            <p>Gouvernement, relations internationales</p>
                        </div>
                    </div>
                </div>
            </div>
        `;
    }

    handleSearchInput(value) {
        // Pourrait implémenter la recherche en temps réel plus tard
    }

    updateStats() {
        document.getElementById('totalSearches').textContent = 
            `${this.totalSearches} recherche${this.totalSearches !== 1 ? 's' : ''} effectuée${this.totalSearches !== 1 ? 's' : ''}`;
    }
}

// Initialisation de l'application
const globalExplorer = new GlobalExplorer();

// Fonctions globales pour les événements HTML
function searchCountry() {
    globalExplorer.searchCountry();
}

function quickSearch(countryName) {
    globalExplorer.quickSearch(countryName);
}