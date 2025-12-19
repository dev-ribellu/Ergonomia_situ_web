// Configuration des sites et contenus audio
const sitesData = [
    {
        title: "Infcor",
        url: "https://www.adecec.net/infcor/",
        audioFile: "ressources/Infcor.mp3",
        description: "Situ Infcor"
    },
    {
        title: "Corsematin",
        url: "https://www.corsematin.com/",
        audioFile: "ressources/CorseMatin.mp3",
        description: "Situ Corsematin"
    },
    {
        title: "RCFM",
        url: "https://www.francebleu.fr/radio/rcfm",
        audioFile: "ressources/IciRFCM.mp3",
        description: "Situ RCFM"
    },
    {
        title: "Assemblea di Corsica",
        url: "https://www.isula.corsica/assemblea/",
        audioFile: "ressources/Assemblédecorsee.mp3",
        description: "Situ Assemblea di Corsica"
    },
    {
        title: "Parlemu Corsu",
        url: "https://www.parlemucorsu.corsica/",
        audioFile: "ressources/ParlemuCorsu.mp3",
        description: "Situ Parlemu Corsu"
    }
];

// Contenus audio pour les présentations
const presentationContent = {
    sitePresentation: "ressources/Presentationsite.mp3",
    personalPresentation: "ressources/PrésenterMoi.mp3"
};

class PadletManager {
    constructor() {
        this.currentAudio = null;
        this.init();
    }

    init() {
        this.renderSites();
    }

    renderSites() {
        const grid = document.getElementById('padletGrid');
        
        grid.innerHTML = sitesData.map((site, index) => `
            <div class="padlet-card" data-index="${index}">
                <h3 class="card-title">${site.title}</h3>
                
                <div class="iframe-container">
                    <iframe 
                        src="${site.url}" 
                        title="${site.title}"
                        loading="lazy"
                        sandbox="allow-same-origin allow-scripts allow-forms"
                        referrerpolicy="no-referrer-when-downgrade">
                    </iframe>
                </div>
                
                <div class="audio-section">
                    <button class="audio-button" onclick="padletManager.toggleAudio(${index})">
                        <span class="audio-icon">🔊</span>
                        <span class="audio-text">Ascoltà l'analisi ergonomica</span>
                    </button>
                    
                    <div class="audio-controls">
                        <button class="control-btn" onclick="padletManager.stopAllAudio()">
                            ⏹️ Piantà
                        </button>
                        <button class="control-btn" onclick="padletManager.pauseAudio()">
                            ⏸️ Pausa
                        </button>
                        <button class="control-btn" onclick="padletManager.resumeAudio()">
                            ▶️ Ripiglià
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }

    // Nouvelle fonction pour la présentation du site
    playPresentationAudio() {
        const button = document.querySelector('.presentation-btn');
        this.stopAllAudio();
        this.playAudioFile(presentationContent.sitePresentation, button);
    }

    // Nouvelle fonction pour la présentation personnelle
    playPersonalAudio() {
        const button = document.querySelector('.personal-btn');
        this.stopAllAudio();
        this.playAudioFile(presentationContent.personalPresentation, button);
    }

    toggleAudio(index) {
        const site = sitesData[index];
        const button = document.querySelector(`[data-index="${index}"] .audio-button`);
        
        if (this.currentAudio && !this.currentAudio.paused) {
            this.stopAllAudio();
            return;
        }

        this.stopAllAudio();
        this.playAudioFile(site.audioFile, button);
    }

    playAudioFile(audioSrc, button) {
        try {
            // Création d'un élément audio HTML5
            const audio = new Audio(audioSrc);
            
            audio.onloadstart = () => {
                button.classList.add('playing');
                const textElement = button.querySelector('.audio-text');
                if (textElement) {
                    textElement.textContent = 'In corsu di lettura...';
                }
            };

            audio.onplay = () => {
                this.currentAudio = audio;
            };

            audio.onended = () => {
                this.resetAudioButton(button);
                this.currentAudio = null;
            };

            audio.onerror = (error) => {
                console.error('Errore audio:', error);
                this.resetAudioButton(button);
                this.currentAudio = null;
                alert('Errore durante a lettura di u file audio. Verificate chì u file esiste è hè accessibile.');
            };

            // Lecture du fichier audio
            audio.play().catch(error => {
                console.error('Errore durante a lettura:', error);
                this.resetAudioButton(button);
                alert('Errore durante a lettura audio. Clicate prima nant\'à a pagina per attivà l\'audio.');
            });

        } catch (error) {
            console.error('Errore durante a creazione di l\'audio:', error);
            alert('Errore durante a lettura audio.');
        }
    }

    stopAllAudio() {
        if (this.currentAudio) {
            this.currentAudio.pause();
            this.currentAudio.currentTime = 0;
        }
        
        // Réinitialiser tous les boutons
        document.querySelectorAll('.audio-button').forEach(button => {
            this.resetAudioButton(button);
        });
        
        this.currentAudio = null;
    }

    pauseAudio() {
        if (this.currentAudio && !this.currentAudio.paused) {
            this.currentAudio.pause();
        }
    }

    resumeAudio() {
        if (this.currentAudio && this.currentAudio.paused) {
            this.currentAudio.play().catch(error => {
                console.error('Errore durante a ripresa:', error);
            });
        }
    }

    resetAudioButton(button) {
        button.classList.remove('playing');
        const textElement = button.querySelector('.audio-text');
        if (textElement) {
            const originalText = button.classList.contains('presentation-btn') ? 'Sente a presentazione di u situ' :
                               button.classList.contains('personal-btn') ? 'Sente a mo presentazione' :
                               'Sente l\'analisi ergonomica';
            textElement.textContent = originalText;
        }
    }

    // Méthode pour mettre à jour un site spécifique avec fichier audio
    updateSite(index, title, url, audioFile, description) {
        if (index >= 0 && index < sitesData.length) {
            sitesData[index] = { title, url, audioFile, description };
            this.renderSites();
        }
    }

    // Méthode pour mettre à jour les contenus de présentation
    updatePresentationContent(siteAudioFile, personalAudioFile) {
        if (siteAudioFile) presentationContent.sitePresentation = siteAudioFile;
        if (personalAudioFile) presentationContent.personalPresentation = personalAudioFile;
    }

    // Méthode pour ajouter un nouveau site dynamiquement
    addSite(title, url, audioFile, description) {
        sitesData.push({ title, url, audioFile, description });
        this.renderSites();
    }

    // Méthode pour mettre à jour les données des sites
    updateSites(newSitesData) {
        sitesData.length = 0; // Vider le tableau
        sitesData.push(...newSitesData);
        this.renderSites();
    }
}

// Initialisation quand la page est chargée
let padletManager;

document.addEventListener('DOMContentLoaded', () => {
    padletManager = new PadletManager();
    
    // Message d'accueil optionnel
    console.log('Padlet Ergonomia inizializatu cù 5 siti è sezzioni di presentazione !');
});

// Fonctions helper pour faciliter la configuration
function configurerSite(index, title, url, audioFile, description = '') {
    if (padletManager) {
        padletManager.updateSite(index, title, url, audioFile, description);
        console.log(`Site ${index + 1} configuré: ${title}`);
    }
}

function configurerPresentations(siteAudioFile, personalAudioFile) {
    if (padletManager) {
        padletManager.updatePresentationContent(siteAudioFile, personalAudioFile);
        console.log('Présentations mises à jour');
    }
}

// Fonction pour configurer tous les sites d'un coup
function configurerTousLesSites(sites) {
    if (padletManager && Array.isArray(sites)) {
        padletManager.updateSites(sites);
        console.log(`${sites.length} sites configurés`);
    }
}