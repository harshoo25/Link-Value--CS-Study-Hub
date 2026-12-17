import React from 'react';
import { Link } from 'react-router-dom';
import './Dashboard.css';
import Sidebar from './Sidebar';
import ResourceCard from './ResourceCard';
import { Filter, X, ArrowLeft, Search, Compass } from 'lucide-react';

export default function Dashboard({
  resources,
  selectedCategory,
  onSelectCategory,
  selectedSemester,
  onSelectSemester,
  selectedTag,
  onSelectTag,
  searchQuery,
  onSearchChange,
  onClearSearch,
  categoryCounts,
  onStatusToggle,
  onDeleteResource,
  onResetData,
  onNavigateHome,
  onOpenAddModal
}) {
  return (
    <section className="dashboard-page" id="dashboard">
      <div className="dashboard-page-container">
        <Sidebar
          selectedCategory={selectedCategory}
          onSelectCategory={onSelectCategory}
          selectedSemester={selectedSemester}
          onSelectSemester={onSelectSemester}
          categoryCounts={categoryCounts}
          onResetData={onResetData}
        />

        <main className="dashboard-page-main">
          <div className="dashboard-page-header">
            <div>
              <div className="header-nav-row">
                <button className="back-home-btn" onClick={onNavigateHome}>
                  <ArrowLeft size={14} />
                  <span>Back to Welcome Page</span>
                </button>
              </div>
              <h1 className="dashboard-page-title">{selectedCategory}</h1>
              <p className="dashboard-page-subtitle">
                {resources.length} {resources.length === 1 ? 'resource' : 'resources'}
              </p>
            </div>

            <div className="header-actions">
              <label className="dashboard-search-bar">
                <Search size={18} className="dashboard-search-icon" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(event) => onSearchChange(event.target.value)}
                  aria-label="Search resources"
                />
              </label>
              <Link to="/discover" className="discover-dash-btn">
                <Compass size={15} aria-hidden="true" />
                <span>Discover</span>
              </Link>
              <button className="add-resource-dash-btn" onClick={onOpenAddModal}>
                <span>Add Resource</span>
              </button>
            </div>
          </div>

          {(selectedCategory !== 'All Resources' || selectedSemester !== 'All Semesters' || selectedTag || searchQuery) && (
            <div className="active-filters-bar">
              <span className="filters-label">Active Filters:</span>
              {selectedSemester !== 'All Semesters' && (
                <span className="filter-chip">
                  {selectedSemester}
                  <X size={12} className="chip-remove" onClick={() => onSelectSemester('All Semesters')} />
                </span>
              )}
              {selectedTag && (
                <span className="filter-chip">
                  #{selectedTag}
                  <X size={12} className="chip-remove" onClick={() => onSelectTag(null)} />
                </span>
              )}
              {searchQuery && (
                <span className="filter-chip">
                  Search: "{searchQuery}"
                  <X size={12} className="chip-remove" onClick={onClearSearch} />
                </span>
              )}
              <button
                className="clear-filters-btn"
                onClick={() => {
                  onSelectCategory('All Resources');
                  onSelectSemester('All Semesters');
                  onSelectTag(null);
                  onClearSearch();
                }}
              >
                Clear All
              </button>
            </div>
          )}

          {resources.length > 0 ? (
            <div className="resource-grid">
              {resources.map((resource) => (
                <ResourceCard
                  key={resource.id}
                  resource={resource}
                  onStatusToggle={onStatusToggle}
                  onTagClick={onSelectTag}
                  onDelete={onDeleteResource}
                />
              ))}
            </div>
          ) : (
            <div className="dashboard-empty-box">
              <Filter size={36} className="empty-icon" />
              <h3>No resources found</h3>
              <p>Try clearing your active filters or searching for a different computer science topic.</p>
              <button
                className="reset-filters-btn"
                onClick={() => {
                  onSelectCategory('All Resources');
                  onSelectSemester('All Semesters');
                  onSelectTag(null);
                  onClearSearch();
                }}
              >
                Reset All Filters
              </button>
            </div>
          )}
        </main>
      </div>
    </section>
  );
}
