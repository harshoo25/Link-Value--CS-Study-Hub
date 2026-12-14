import React, { useCallback, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate, useOutletContext, useParams } from 'react-router-dom';
import Dashboard from '../components/Dashboard';
import NotFound from './NotFound';
import {
  deleteResource,
  openAddModal,
  resetExplorer,
  selectCategoryCounts,
  selectFilteredResources,
  setSearchQuery,
  setSelectedCategory,
  setSelectedSemester,
  setSelectedTag,
  toggleResourceStatus
} from '../store/appSlice';
import { getDefaultResources } from '../utils/storage';
import { categoryFromSlug } from '../utils/categories';

export default function DashboardPage() {
  const { categorySlug = 'all' } = useParams();
  const category = categoryFromSlug(categorySlug);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const { onSelectCategory: navigateToCategory } = useOutletContext();

  const selectedCategory = useSelector((state) => state.app.selectedCategory);
  const selectedSemester = useSelector((state) => state.app.selectedSemester);
  const selectedTag = useSelector((state) => state.app.selectedTag);
  const searchQuery = useSelector((state) => state.app.searchQuery);
  const filteredResources = useSelector(selectFilteredResources);
  const categoryCounts = useSelector(selectCategoryCounts);

  const categoryName = category?.name;
  useEffect(() => {
    if (categoryName) dispatch(setSelectedCategory(categoryName));
  }, [categoryName, dispatch]);

  const handleStatusToggle = useCallback((id) => dispatch(toggleResourceStatus(id)), [dispatch]);
  const handleDelete = useCallback((id) => dispatch(deleteResource(id)), [dispatch]);
  const handleTagClick = useCallback((tag) => dispatch(setSelectedTag(tag)), [dispatch]);
  const handleResetData = useCallback(
    () => dispatch(resetExplorer(getDefaultResources())),
    [dispatch]
  );
  const handleNavigateHome = useCallback(() => {
    navigate('/');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [navigate]);
  const handleOpenAddModal = useCallback(() => dispatch(openAddModal()), [dispatch]);

  if (!category) return <NotFound />;

  return (
    <Dashboard
      resources={filteredResources}
      selectedCategory={selectedCategory}
      onSelectCategory={navigateToCategory}
      selectedSemester={selectedSemester}
      onSelectSemester={(semester) => dispatch(setSelectedSemester(semester))}
      selectedTag={selectedTag}
      onSelectTag={handleTagClick}
      searchQuery={searchQuery}
      onSearchChange={(query) => dispatch(setSearchQuery(query))}
      onClearSearch={() => dispatch(setSearchQuery(''))}
      categoryCounts={categoryCounts}
      onStatusToggle={handleStatusToggle}
      onDeleteResource={handleDelete}
      onResetData={handleResetData}
      onNavigateHome={handleNavigateHome}
      onOpenAddModal={handleOpenAddModal}
    />
  );
}
