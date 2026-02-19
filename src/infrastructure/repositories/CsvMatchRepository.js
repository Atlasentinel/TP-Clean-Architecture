const fs = require('fs').promises;
const Match = require('../../domain/Match');
const MatchRepository = require('../../application/interfaces/MatchRepository');

class CsvMatchRepository extends MatchRepository {
    constructor(filePath) {
        super();
        this.filePath = filePath;
        this.matches = [];
    }

    async getAll() {
        if (this.matches.length > 0) return this.matches;

        try {
            const data = await fs.readFile(this.filePath, 'utf8');
            const lines = data.split('\n').filter(line => line.trim() !== '');
            lines.shift();

            this.matches = lines.map(line => {
                const cols = line.split(','); 
                
                return new Match(
                    cols[0], // date
                    cols[1], // home_team
                    cols[2], // away_team
                    cols[3], // home_score
                    cols[4], // away_score
                    cols[5], // tournament
                    cols[6], // city
                    cols[7], // country
                    cols[8]  // neutral
                );
            });
            return this.matches;
        } catch (error) {
            console.error(error);
            return [];
        }
    }
}
module.exports = CsvMatchRepository;