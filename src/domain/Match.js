class Match {
    constructor(date, homeTeam, awayTeam, homeScore, awayScore, tournament, city, country, neutral) {
        this.date = new Date(date);
        this.homeTeam = homeTeam;
        this.awayTeam = awayTeam;
        this.homeScore = parseInt(homeScore);
        this.awayScore = parseInt(awayScore);
        this.tournament = tournament;
        this.city = city;
        this.country = country;
        this.neutral = neutral === 'TRUE';
    }

    toString() {
        return `${this.date.toISOString().split('T')[0]} : ${this.homeTeam} vs ${this.awayTeam} (${this.homeScore}-${this.awayScore})`;
    }
}
module.exports = Match;