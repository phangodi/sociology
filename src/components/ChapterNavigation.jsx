import React from 'react';
import { Link } from 'react-router-dom';
import './ChapterNavigation.css';

const ChapterNavigation = ({ currentChapter }) => {
  const prevChapter = currentChapter > 1 ? currentChapter - 1 : null;
  const nextChapter = currentChapter < 7 ? currentChapter + 1 : null;

  return (
    <div className="chapter-navigation">
      {prevChapter ? (
        <Link to={`/chapter/${prevChapter}`} className="nav-button">
          ← Chapter {prevChapter}
        </Link>
      ) : (
        <Link to="/" className="nav-button">
          ← Home
        </Link>
      )}
      
      {nextChapter ? (
        <Link to={`/chapter/${nextChapter}`} className="nav-button">
          Chapter {nextChapter} →
        </Link>
      ) : (
        <Link to="/" className="nav-button">
          Home →
        </Link>
      )}
    </div>
  );
};

export default ChapterNavigation;
