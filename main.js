const path = require('path');
const readline = require('readline');

// Imports
const CsvMatchRepository = require('./src/infrastructure/repositories/CsvMatchRepository');
const GetAllMatches = require('./src/application/use_cases/GetAllMatches');
const GetAllTeams = require('./src/application/use_cases/GetAllTeams');
const GetMatchesByTeam = require('./src/application/use_cases/GetMatchesByTeam');

// Config
const DATA_FILE = path.join(__dirname, 'data.csv');

// Initialisation
const matchRepo = new CsvMatchRepository(DATA_FILE);
const getAllMatches = new GetAllMatches(matchRepo);
const getAllTeams = new GetAllTeams(matchRepo);
const getMatchesByTeam = new GetMatchesByTeam(matchRepo);

// Interface Ligne de Commande
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function showMenu() {
    console.log('\n--- ⚽ TRD ANALYTICS : FOOTBALL EDITION ⚽ ---');
    console.log('1. Afficher tous les matchs');
    console.log('2. Afficher toutes les équipes');
    console.log('3. Chercher les matchs d\'une équipe');
    console.log('0. Quitter');
    rl.question('Votre choix : ', handleInput);
}

async function handleInput(choice) {
    console.clear();
    try {
        switch (choice.trim()) {
            case '1':
                const matches = await getAllMatches.execute();
                console.log(`\n📊 ${matches.length} matchs trouvés :`);
                // On n'affiche que les 10 premiers pour pas spammer la console
                matches.slice(0, 10).forEach(m => console.log(m.toString()));
                console.log('... (et ' + (matches.length - 10) + ' autres)');
                break;

            case '2':
                const teams = await getAllTeams.execute();
                console.log(`\n🌍 ${teams.length} équipes trouvées :`);
                teams.forEach(t => process.stdout.write(t + ' | '));
                console.log('\n');
                break;

            case '3':
                rl.question('Nom de l\'équipe (ex: France) : ', async (teamName) => {
                    const teamMatches = await getMatchesByTeam.execute(teamName);
                    console.log(`\n🔎 Matchs pour "${teamName}" (${teamMatches.length}) :`);
                    teamMatches.forEach(m => console.log(m.toString()));
                    showMenu();
                });
                return; // On retourne ici pour ne pas réafficher le menu 2 fois cause async

            case '0':
                console.log('👋 Au revoir !');
                rl.close();
                process.exit(0);
                break;
            default:
                console.log('❌ Choix invalide.');
        }
    } catch (e) {
        console.error('Erreur :', e.message);
    }
    
    // Réafficher le menu sauf si on est dans le cas 3
    if (choice.trim() !== '3') showMenu();
}

// Démarrage
showMenu();