export default function CarouselStatus({ request, emptyMessage, variant = 'covers' }) {
  if (request.isLoading) {
    return (
      <div className="w-full min-w-0 p-3" role="status" aria-live="polite" aria-busy="true">
        <span className="sr-only">Loading books</span>
        <div aria-hidden="true" className={`carousel-loading carousel-loading--${variant}`}>
          {variant === 'details' ? (
            <>
              <div className="carousel-skeleton carousel-skeleton-cover" />
              <div className="carousel-skeleton-copy">
                <div className="carousel-skeleton carousel-skeleton-title" />
                <div className="carousel-skeleton carousel-skeleton-line" />
                <div className="carousel-skeleton carousel-skeleton-line carousel-skeleton-short" />
                <div className="carousel-skeleton carousel-skeleton-tag" />
              </div>
            </>
          ) : [0, 1, 2].map(index => (
            <div className="carousel-skeleton-book" key={index} style={{ '--skeleton-delay': `${index * 160}ms` }}>
              <div className="carousel-skeleton carousel-skeleton-cover" />
              <div className="carousel-skeleton carousel-skeleton-line" />
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="w-full p-4 text-center text-sm text-carousel-muted" role="status">
      {request.error ? (
        <>
          <p>Unable to load books. Please try again.</p>
          <button className="mt-2 cursor-pointer underline" onClick={() => request.retry?.()}>Retry</button>
        </>
      ) : emptyMessage}
    </div>
  );
}
