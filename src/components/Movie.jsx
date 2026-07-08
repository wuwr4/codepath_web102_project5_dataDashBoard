
const Movie = ( {name, releaseDate, summary, poster, numVotes, rating, earnings, budget}) => {

    const formatDate = (dateString) => {
        const formatted = new Date(dateString).toLocaleDateString("en-us", {
        year: "numeric",
        month: "long",
        day: "numeric"
        })

        return formatted
    }

    return (
        <>
        <li>
        
            <div className="movie-card">

                <img src={poster} />

                <div className="info">
                    <h1> {name} </h1>
                    <h2> Release: {formatDate(releaseDate)} </h2>
                    <h2> Avg Rating: {rating} ({numVotes} votes) </h2>
                    <h2> Box Office: ${earnings.toLocaleString()} USD </h2>
                    <h2> Budget: ${budget.toLocaleString()} USD </h2>
                </div>
                
            </div>

        </li>
        </>
    )
};

export default Movie;