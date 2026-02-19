class GetMatchesByTeam {
    constructor(matchRepository) {
        this.matchRepository = matchRepository;
    }

    async execute(teamName) {
        const matches = await this.matchRepository.getAll();
        
        const search = teamName.toLowerCase();
        return matches.filter(match => 
            match.homeTeam.toLowerCase() === search || 
            match.awayTeam.toLowerCase() === search
        );
    }
}
module.exports = GetMatchesByTeam;