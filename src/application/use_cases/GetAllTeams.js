class GetAllTeams {
    constructor(matchRepository) {
        this.matchRepository = matchRepository;
    }

    async execute() {
        const matches = await this.matchRepository.getAll();
        const teams = new Set();

        matches.forEach(match => {
            teams.add(match.homeTeam);
            teams.add(match.awayTeam);
        });

        return Array.from(teams).sort();
    }
}
module.exports = GetAllTeams;