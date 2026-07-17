import React from 'react';
import { Helmet } from 'react-helmet-async';
import { useLocation } from 'react-router-dom';

// Base production domain used for canonical + hreflang alternates.
const BASE_URL = 'https://vision-slide-visionary.lovable.app';

// Target markets. All share English content on the same URL set, so each
// regional English variant self-references the current page. This tells
// Google the English pages serve these regions. Real per-region content
// would require separate URLs (e.g. /us/, /gb/) — see notes in chat.
const HREFLANGS = ['en', 'en-US', 'en-GB', 'en-AE', 'en-IN', 'x-default'];

const Hreflang = () => {
  const { pathname } = useLocation();
  // Normalise: strip trailing slash (except root) to avoid duplicate URLs.
  const path = pathname !== '/' ? pathname.replace(/\/$/, '') : '/';
  const url = `${BASE_URL}${path === '/' ? '/' : path}`;

  return (
    <Helmet>
      <link rel="canonical" href={url} />
      {HREFLANGS.map((lang) => (
        <link key={lang} rel="alternate" hrefLang={lang} href={url} />
      ))}
    </Helmet>
  );
};

export default Hreflang;
