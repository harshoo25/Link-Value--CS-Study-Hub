import React, { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BookmarkCheck,
  BookmarkPlus,
  Compass,
  ExternalLink,
  Search,
  Sparkles,
  Star
} from 'lucide-react';
import { addResource } from '../store/appSlice';
import {
  DISCOVER_TOPICS,
  normalizeResourceUrl,
  searchPublicResources
} from '../utils/discoverApi';
import './DiscoverPage.css';

const SAVE_CATEGORIES = ['Core CS', 'AI/ML', 'Web Dev', 'Academics'];
const DEFAULT_QUERY = 'data structures algorithms';

export default function DiscoverPage() {
  const dispatch = useDispatch();
  const savedResources = useSelector((state) => state.app.resources);

  const [inputValue, setInputValue] = useState(DEFAULT_QUERY);
  const [activeQuery, setActiveQuery] = useState(DEFAULT_QUERY);
  const [results, setResults] = useState([]);
  const [categoryById, setCategoryById] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState('');

  // Track already-saved URLs so we can show "Saved" instead of creating duplicates.
  const savedUrls = new Set(savedResources.map((item) => normalizeResourceUrl(item.url)));

  async function loadRepositories(query, signal) {
    setIsLoading(true);
    setError('');
    try {
      const items = await searchPublicResources({ query, signal });
      setResults(items);
    } catch (err) {
      if (err.name === 'AbortError') return;
      setError(err.message || 'Could not load GitHub repositories right now.');
      setResults([]);
    } finally {
      setIsLoading(false);
    }
  }

  // Fetch GitHub repositories whenever the active search query changes.
  useEffect(() => {
    const controller = new AbortController();
    loadRepositories(activeQuery, controller.signal);
    return () => controller.abort();
  }, [activeQuery]);

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const trimmed = inputValue.trim();
    if (trimmed) setActiveQuery(trimmed);
  };

  const handleTopicClick = (topicQuery) => {
    setInputValue(topicQuery);
    setActiveQuery(topicQuery);
  };

  const handleSave = (item) => {
    if (savedUrls.has(normalizeResourceUrl(item.url))) return;

    const chosenCategory = categoryById[item.id] || item.suggestedCategory || 'Core CS';
    dispatch(
      addResource({
        id: `res-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
        title: item.title,
        description: item.description,
        url: item.url,
        category: chosenCategory,
        semester: 'Semester 1',
        tags: item.tags,
        status: 'To Read'
      })
    );
  };

  return (
    <section className="discover-page" aria-labelledby="discover-title">
      <div className="discover-container">
        <div className="discover-top-nav">
          <Link to="/dashboard" className="discover-back-link">
            <ArrowLeft size={15} aria-hidden="true" />
            <span>Back to Dashboard</span>
          </Link>
          <span className="discover-saved-count">
            {savedResources.length} saved in library
          </span>
        </div>

        <header className="discover-header">
          <p className="discover-kicker">
            <Compass size={14} aria-hidden="true" />
            <span>GITHUB DISCOVERY HUB</span>
          </p>
          <h1 id="discover-title" className="discover-title">
            Explore GitHub CS resources
          </h1>
          <p className="discover-subtitle">
            Search open-source GitHub repositories and save picks straight into your dashboard.
          </p>
        </header>

        <div className="discover-controls">
          <form className="discover-search-form" onSubmit={handleSearchSubmit}>
            <label className="discover-search-box">
              <Search size={18} className="discover-search-icon" aria-hidden="true" />
              <input
                type="search"
                value={inputValue}
                onChange={(event) => setInputValue(event.target.value)}
                placeholder="Search algorithms, react, system design..."
                aria-label="Search GitHub repositories"
              />
            </label>
            <button type="submit" className="discover-search-btn" disabled={isLoading}>
              Search
            </button>
          </form>
        </div>

        <div className="discover-topics" aria-label="Quick topics">
          <span className="topics-label">Popular:</span>
          {DISCOVER_TOPICS.map((topic) => (
            <button
              key={topic.label}
              type="button"
              className={`topic-chip ${activeQuery.toLowerCase() === topic.query ? 'active' : ''}`}
              onClick={() => handleTopicClick(topic.query)}
            >
              {topic.label}
            </button>
          ))}
        </div>

        {isLoading ? (
          <div className="discover-state-box" role="status">
            <Sparkles size={24} className="discover-state-icon" aria-hidden="true" />
            <p>Fetching GitHub repositories for &ldquo;{activeQuery}&rdquo;...</p>
          </div>
        ) : error ? (
          <div className="discover-state-box discover-error-box" role="alert">
            <p>{error}</p>
            <button
              type="button"
              className="discover-retry-btn"
              onClick={() => loadRepositories(activeQuery)}
            >
              Try again
            </button>
          </div>
        ) : results.length === 0 ? (
          <div className="discover-state-box">
            <p>No repositories found for &ldquo;{activeQuery}&rdquo;. Try another keyword.</p>
          </div>
        ) : (
          <div className="discover-grid">
            {results.map((item) => {
              const isSaved = savedUrls.has(normalizeResourceUrl(item.url));
              const selectedCategory = categoryById[item.id] || item.suggestedCategory || 'Core CS';

              return (
                <article key={item.id} className="discover-card">
                  <div className="discover-card-top">
                    <span className="discover-source-badge source-github">GitHub</span>
                    <span className="discover-metric">
                      <Star size={13} aria-hidden="true" />
                      <span>{item.metricLabel}</span>
                    </span>
                  </div>

                  <h2 className="discover-card-title">{item.title}</h2>
                  <p className="discover-card-author">by {item.author}</p>
                  <p className="discover-card-desc">{item.description}</p>

                  {item.tags.length > 0 && (
                    <div className="discover-card-tags">
                      {item.tags.map((tag) => (
                        <span key={tag} className="discover-tag">
                          #{tag}
                        </span>
                      ))}
                    </div>
                  )}

                  <div className="discover-card-save-row">
                    <label className="discover-category-label">
                      <span>Save to</span>
                      <select
                        value={selectedCategory}
                        onChange={(event) =>
                          setCategoryById((prev) => ({ ...prev, [item.id]: event.target.value }))
                        }
                        aria-label={`Category for ${item.title}`}
                        disabled={isSaved}
                      >
                        {SAVE_CATEGORIES.map((cat) => (
                          <option key={cat} value={cat}>
                            {cat}
                          </option>
                        ))}
                      </select>
                    </label>
                  </div>

                  <div className="discover-card-footer">
                    <a
                      href={item.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="discover-open-btn"
                    >
                      <span>Open</span>
                      <ExternalLink size={13} aria-hidden="true" />
                    </a>

                    <button
                      type="button"
                      className={`discover-save-btn ${isSaved ? 'saved' : ''}`}
                      onClick={() => handleSave(item)}
                      disabled={isSaved}
                    >
                      {isSaved ? (
                        <>
                          <BookmarkCheck size={15} aria-hidden="true" />
                          <span>Saved</span>
                        </>
                      ) : (
                        <>
                          <BookmarkPlus size={15} aria-hidden="true" />
                          <span>Save to Dashboard</span>
                        </>
                      )}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}
