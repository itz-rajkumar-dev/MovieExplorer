import { Link } from "react-router-dom";

function Favorites() {
  return (
    <>
      <div className="container py-5">

        <div className="d-flex justify-content-between align-items-center mb-5">

          <div>
            <h1 className="fw-bold">
              ❤️ My Favorite Movies
            </h1>

            <p className="text-muted">
              Your saved collection of favorite movies.
            </p>
          </div>

          <Link to="/" className="btn btn-warning">
            ← Back Home
          </Link>

        </div>

        <div className="row">

          {[1, 2, 3, 4].map((item) => (

            <div className="col-lg-3 col-md-6 mb-4" key={item}>

              <div className="card shadow border-0 h-100">

                <img
                  src={`https://picsum.photos/300/450?random=${item}`}
                  className="card-img-top"
                  alt=""
                />

                <div className="card-body">

                  <h5 className="fw-bold">
                    Movie {item}
                  </h5>

                  <p className="text-warning mb-1">
                    ⭐ 8.{item}
                  </p>

                  <p className="text-muted">
                    Action • 202{item}
                  </p>

                  <div className="d-grid gap-2">

                    <Link
                      to={`/movie/${item}`}
                      className="btn btn-warning"
                    >
                      View Details
                    </Link>

                    <button className="btn btn-outline-danger">
                      Remove ❤️
                    </button>

                  </div>

                </div>

              </div>

            </div>

          ))}

        </div>

      </div>

      <div className="text-center py-5">

    <h1 className="display-1">
        💔
    </h1>

    <h2 className="fw-bold">
        No Favorite Movies
    </h2>

    <p className="text-muted">
        Start adding your favorite movies.
    </p>

    <Link to="/" className="btn btn-warning mt-3">
        Browse Movies
    </Link>

</div>
    </>
  );
}

export default Favorites;