import React, { useEffect, useRef, useState } from 'react'
import { useNavigate, useSearchParams } from 'react-router-dom'
import { PageLink, Pagination, PaginationContent } from './ui/pagination';
import { useContext } from 'react';
import { BookSearchContext } from '../context/BookSearchContext';
import gsap from 'gsap'
import SearchPageNone from './ui/SearchPageNone';
import { useLocation } from 'react-router-dom';

const SearchPagePaginationResults = ({ totalPages, }) => {
  const { state } = useContext(BookSearchContext);
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const location = useLocation();
  const searchQuery = searchParams.get('query'); // gets the ?query="get this"
  const p1 = searchParams.get('p1');
  const p2 = searchParams.get('p2');
  const page = Number(searchParams.get('page')) || 1; // gets the page ?page=
  const paginationButtonArray = useRef([]);
  const pageContentRef = useRef(null);
  const paginationRef = useRef(null);
  const currentPage = useRef(null)
  const [cameFromNone, setCameFromNone] = useState(false);

  // useEffect(() => {
  //   setPageParam(page); // if page change then this will execute
  // }, [page])
  //
  // i think this was a leetcode problem? maximum sliding i forgot.
  const pages = [];
  const range = 2;
  const safeTotalPages = Math.max(totalPages ?? 0, 1);
  for (let i = Math.max(1, page - range); i <= Math.min(safeTotalPages, page + range); i++) {
    pages.push(i)
  }

  function handlePage(num) {
    let type = undefined;

    if (state.searchType[0] === null && state.searchType[1] === null) {
      console.error("User needs to toggle a search type.")
      alert("User needs to toggle a search type.")
      return;
    }

    console.log(searchQuery)
    if (searchQuery === "null" || searchQuery === null) {
      navigate(`/search/title-author?title=${p1}&author=${p2}&page=${num}`)
      console.error("input something")
      return;
    }

    if (state.searchType.includes(null)) {
      if (state.searchType[0] === 'title') {
        type = "title";
      } else if (state.searchType[1] === 'author') {
        type = "author";
      }

      navigate(
        `/search/${type}?query=${searchQuery}&page=${num}`
      )

    } else {

      console.log("page for author and title")
      // const title = searchParams.get('p1');
      // const author = searchParams.get('p2')
      const title = searchParams.get('title');
      const author = searchParams.get('author');

      if (title === null && author === null) {
        alert("Please Input title and author");
        return;
      }
      navigate(`/search/title-author?title=${title}&author=${author}&page=${num}`)

    }

    currentPage.current = page
  }

  useEffect(() => {
    if (sessionStorage.getItem("fromNone") === "true") {
      setCameFromNone(true);
      sessionStorage.removeItem("fromNone");
    }

  }, [location])

  useEffect(() => {
    if (!pageContentRef.current) return;

    if (cameFromNone) {
      gsap.set(pageContentRef.current, { autoAlpha: 0, x: 30 });
      gsap.to(pageContentRef.current, {
        autoAlpha: 1,
        x: 0,
        duration: 0.5,
        ease: "power3.in",
      })
    }

    setCameFromNone(false)

    if (page > currentPage.current) {
      gsap.fromTo(
        pageContentRef.current,
        { x: 30 },
        { x: 0 }
      );
    } else {
      gsap.fromTo(
        pageContentRef.current,
        { x: -30 },
        { x: 0 }
      );
    }

    const buttons = paginationButtonArray.current.filter(Boolean);

    if (buttons.length > 0) {
      const staggerFrom = (page === 1 || page === 2) ? "start" : "center";
      // uses the page number rather than the dom node because the dom node will always be truthy.
      gsap.fromTo(
        buttons,
        { autoAlpha: 0, y: 20 },
        { autoAlpha: 1, y: 0, duration: 0.4, stagger: { each: 0.05, from: staggerFrom }, ease: "power3.out" }
        // also take note. stagger property is very smart and knows the length of the array.
      );
    }

    return () => {

    }

  }, [page, cameFromNone]); // run when page changes

  if (!state.bookData?.numFound) {
    return (
      <div className='flex justify-center items-center pr-5'>
        <SearchPageNone />
      </div>
    )
  }

  if (!state.bookData?.docs) {
    return (
      <div className='flex justify-center items-center pr-5'>
        <SearchPageNone />
      </div>
    )
  }


  return (
    <div className='flex items-center'>
      <Pagination
        ref={paginationRef}>
        <PaginationContent
          ref={pageContentRef}
        > {/* */}
          {/* Button here */}
          {pages.map((num, index) => (
            <PageLink
              key={num}
              onClick={() => handlePage(num)}
              ref={(el) => paginationButtonArray.current[index] = el}
              className={`page-btn max-w-[110px] border ${num === page ? 'bg-library-gold text-library-accent-fg border-library-gold' : 'bg-library-surface text-library-text border-library-border'} px-[15px] py-[10px] rounded-[65px] cursor-pointer hover:bg-library-gold hover:text-library-accent-fg transition-all duration-250 text-center shadow-custom4-first-content`}
            >
              {num}
            </PageLink>
          ))}
          {/* Button here */}
        </PaginationContent>
      </Pagination>
    </div>
  )
}

export default SearchPagePaginationResults
