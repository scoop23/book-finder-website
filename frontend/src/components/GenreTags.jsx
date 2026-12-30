import React from 'react'

const GenreTags = ({ genre }) => { // genre is an array of subjects/genre
  const genreArray = Array.isArray(genre) ? genre : typeof (genre) === 'string' ? [genre] : []
  /* we check first if its an array then if true return the genre of which we assume as an array, then if not check the type of genre if its a string then convert it to an array else not return an array */
  return (
    <div className='flex gap-2'>
      {
        genreArray.length > 0 ? (
          genreArray.map((genreName, index) => {
            let genreBuffer = undefined;
            const lowerCasedGenre = genreName?.toLowerCase();
            const tagStyle = 'border border-library-border';
            const styleHex = 'var(--library-active)';

            if (genreName.length > 30) {
              genreBuffer = "Genre Too long";
            }

            return genreBuffer ? (
              <div key={index} className={`${lowerCasedGenre}-tag ${tagStyle} rounded-2xl p-7  px-3 text-[13px] max-h-[45px] shadow-custom4-first-content text-center flex items-center`} style={{
                backgroundColor: `${styleHex}`,
                color: 'var(--library-gold-hover)'
              }}>
                {genreBuffer}
              </div>
            ) : (
              <div key={index} className={`${lowerCasedGenre}-tag ${tagStyle} rounded-2xl p-5 px-4 text-[12px] max-h-[50px] shadow-custom4-first-content text-center flex items-center`} style={{
                backgroundColor: `${styleHex}`,
                color: 'var(--library-gold-hover)'
              }}>
                {genreName}
              </div>
            )
          })) : (
          <div className="unkown-tag bg-library-raised text-library-muted border border-library-border rounded-2xl p-2 text-[12px] font-satoshi max-h-[36px] shadow-custom4-first-content text-center w-[130px]">
            Unknown Genre
          </div>
        )
      }
    </div>
  );
};


export default GenreTags;
