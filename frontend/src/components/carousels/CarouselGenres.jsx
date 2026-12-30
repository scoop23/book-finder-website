import { toHex } from "../../../../shared/constants/genres.jsx";
import { useRef } from "react";
import gsap from "gsap";
import { useContext } from 'react';
import { BookSearchContext } from '../../context/BookSearchContext';

const CarouselGenres = ({ genres, dispatch, setGenreColor }) => {
  const { state } = useContext(BookSearchContext);
  const selectedGenre = (Array.isArray(state.genreTag) ? state.genreTag.join(' ') : state.genreTag).toLowerCase();
  const arrGenreCardRef = useRef([]);
  const myGenres = Object.keys(genres) // get keys
  const availableGenres = myGenres.slice(0, 5); // get 6 genres
  const myCapitalizedGenres = availableGenres.map(g => {
    const capitalizedG = g[0].toUpperCase() + g.slice(1)
    for (let i = 0; i < capitalizedG.length; i++) {
      if (capitalizedG[i] === ' ') {
        const noSpace = capitalizedG.split(' ')
        return noSpace
      }
    }
    return capitalizedG;
  }) // capitalize

  function genreClick(genre) {
    const genreColorHex = 'bg-[#c9a96e]';
    setGenreColor(genreColorHex);
    dispatch({ type: "SET_GENRE", payload: genre });
  }

  function onHover(index, theGenre) {
    let hexColor = toHex('bg-[#c9a96e]');
    hexColor = hexColor.toLowerCase();
    if (arrGenreCardRef.current[index]) {
      gsap.to(arrGenreCardRef.current[index], {
        duration: 0.6,
        y: -5,
        boxShadow: ` 0 8px 10px -6px  ${hexColor}`,
        border: "1px solid " + hexColor
      })
    }
  }

  function offHover(index) {
    let hexColor = toHex('bg-[#c9a96e]');
    hexColor = hexColor.toLowerCase();
    if (arrGenreCardRef.current[index]) {
      gsap.to(arrGenreCardRef.current[index], {
        duration: 0.6,
        y: 0,
        boxShadow: `0px 0px 0px 0px ${hexColor}`,
        clearProps: "border,borderColor"
      })
    }
  }

  return myCapitalizedGenres.map((genre, index) => {
    let theGenre = ''
    let lowerCasedGenre = ''
    if (Array.isArray(genre)) {
      let joinedArrayGenre = genre.join(' ');
      lowerCasedGenre = joinedArrayGenre.toLowerCase();
      theGenre = genre[0]
    } else {
      theGenre = genre
      lowerCasedGenre = theGenre.toLowerCase()
    }

    return (
      <div
        role="button"
        tabIndex={0}
        aria-pressed={selectedGenre === lowerCasedGenre}
        onKeyDown={(event) => {
          if (event.key === 'Enter' || event.key === ' ') {
            event.preventDefault();
            genreClick(genre);
          }
        }}
        className="genre-tag w-[80px] h-[24px] rounded-[6px] font-light bg-carousel-card text-carousel-muted border border-carousel-border aria-pressed:bg-carousel-card-active aria-pressed:text-carousel-accent-hover aria-pressed:border-carousel-accent cursor-pointer px-2 py-3.5 text-[12px] text-center flex justify-center items-center font-inter"
        onClick={() => genreClick(genre)}
        ref={(el) => (arrGenreCardRef.current[index] = el)}
        onMouseEnter={() => onHover(index, lowerCasedGenre)}
        onMouseLeave={() => offHover(index)}
        key={index}
      >
        {theGenre}
      </div>
    )
  })
}

export default CarouselGenres;
