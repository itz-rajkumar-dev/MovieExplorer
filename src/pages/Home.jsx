
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
     

      {/* Hero Section */}
      <section className="hero">
        <div className="container">
          <div className="row align-items-center min-vh-75">

            <div className="col-lg-6">
              <span className="badge bg-danger px-3 py-2 mb-3">
                Now Streaming
              </span>

              <Link className="display-4 fw-bold text-white" to="/favorites">
                Discover Your Next
                <span className="text-warning"> Favorite Movie</span>
              </Link>

              <p className="text-light mt-3">
                Browse thousands of movies, search by title, explore ratings,
                trailers and save your favorites.
              </p>

              <button className="btn btn-warning btn-lg me-3">
                Explore Movies
              </button>

              <button className="btn btn-outline-light btn-lg">
                Watch Trailer
              </button>
            </div>

            <div className="col-lg-6 text-center">
              <img
                src="https://images.unsplash.com/photo-1489599849927-2ee91cede3ba?w=900"
                className="img-fluid rounded-4 shadow-lg"
                alt=""
              />
            </div>

          </div>
        </div>
      </section>

      {/* Trending */}
      <section className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-4">

          <h2 className="text-white">
            🔥 Trending Movies
          </h2>

          <button className="btn btn-outline-warning">
            View All
          </button>

        </div>

        <div className="row">

          {[1,2,3,4].map((item)=>(
            <div className="col-lg-3 mb-4" key={item}>

              <div className="card movie-card">

                <img
                  src="/images/avg.avif"
                  className="card-img-top"
                />

                <div className="card-body">

                  <h5 className="fw-bold">
                    Avenger End Game
                  </h5>

                  <p className="text-warning">
                    ⭐ 8.9
                  </p>

                 <Link
   className="btn btn-warning w-100"
  to={`/movie/${item}`}
>
  View Details
</Link>

                </div>

              </div>

            </div>
          ))}

        </div>

      </section>
      {/* Search Section */}

<section className="container my-5">

    <div className="row justify-content-center">

        <div className="col-lg-8">

            <div className="input-group">

                <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Search Movies..."
                />

                <button className="btn btn-warning">
                    <i className="fa-solid fa-magnifying-glass"></i>
                </button>

            </div>

        </div>

    </div>

</section>

{/* Categories */}

<section className="container mb-5">

    <div className="d-flex flex-wrap gap-3 justify-content-center">

        <button className="btn btn-outline-warning">Action</button>

        <button className="btn btn-outline-warning">Comedy</button>

        <button className="btn btn-outline-warning">Adventure</button>

        <button className="btn btn-outline-warning">Sci-Fi</button>

        <button className="btn btn-outline-warning">Horror</button>

        <button className="btn btn-outline-warning">Romance</button>

        <button className="btn btn-outline-warning">Animation</button>

    </div>

</section>

     
    </>
  );
}
export default Home;