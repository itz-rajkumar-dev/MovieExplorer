import { Link } from "react-router-dom";

function MovieDetails() {
  return (
    <>
      <div className="container py-5">

        {/* Back Button */}
        <Link to="/" className="btn btn-outline-warning mb-4">
          ← Back To Home
        </Link>

        <div className="row g-5 align-items-center">

          {/* Poster */}
          <div className="col-lg-4">
            <img
              src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=700"
              className="img-fluid rounded-4 shadow-lg"
              alt="Movie Poster"
            />
          </div>

          {/* Movie Details */}
          <div className="col-lg-8">

            <span className="badge bg-danger mb-3">
              Now Streaming
            </span>

            <h1 className="display-5 fw-bold">
              Avengers: Endgame
            </h1>

            <div className="my-3">

              <span className="badge bg-warning text-dark me-2">
                ⭐ 8.9/10
              </span>

              <span className="badge bg-secondary me-2">
                2019
              </span>

              <span className="badge bg-primary">
                Action
              </span>

            </div>

            <p className="lead mt-4">
              After the devastating events of Infinity War,
              the Avengers assemble one final time to undo
              Thanos' actions and restore balance to the universe.
            </p>

            <hr />

            <div className="row">

              <div className="col-md-6 mb-3">
                <h5>Director</h5>
                <p>Anthony Russo</p>
              </div>

              <div className="col-md-6 mb-3">
                <h5>Runtime</h5>
                <p>181 Minutes</p>
              </div>

              <div className="col-md-6 mb-3">
                <h5>Language</h5>
                <p>English</p>
              </div>

              <div className="col-md-6 mb-3">
                <h5>Release Date</h5>
                <p>26 April 2019</p>
              </div>

            </div>

            <div className="mt-4">

              <button className="btn btn-warning btn-lg me-3">
                ❤️ Add To Favorites
              </button>

              <button className="btn btn-outline-light btn-lg bg-red">
                ▶ Watch Trailer
              </button>

            </div>

          </div>

        </div>

        {/* Cast */}
        <section className="mt-5">

          <h2 className="mb-4">
            Cast
          </h2>

          <div className="row">

            {["Robert Downey Jr.","Chris Evans","Scarlett Johansson","Chris Hemsworth"].map((actor,index)=>(

              <div className="col-md-3 mb-4" key={index}>

                <div className="card text-center shadow">

                  <img
                    src="https://via.placeholder.com/300x350"
                    className="card-img-top"
                    alt={actor}
                  />

                  <div className="card-body">

                    <h6>{actor}</h6>

                  </div>

                </div>

              </div>

            ))}

          </div>

        </section>

      </div>
    </>
  );
}

export default MovieDetails;