import React from 'react'

export default function MovieCards() {
    return (
        <div className="w-310px h-460px m-1.5rem position-relative border-radius-12px overflow-hidden border-none transition-all-0.4s-cubic-bezier-0.175-0.885-0-1-shadow-0px-13px-10px--7px-rgba-0-0-0-0.1">
            <div>
                <h3>{movie.Year}</h3>
                <br></br>
                <p>{plot}</p>
            </div>
            <div>
                <img src={movie.Poster} alt={movie.Title} />
            </div>
            <div>
                <span>{movie.Type}</span>
                <h3>{movie.Title}</h3>
            </div>
        </div>
    )
}

