import React, { useCallback } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import Hero from '../components/Hero';
import Features from '../components/Features';
import CategoriesSection from '../components/CategoriesSection';
import StatsSection from '../components/StatsSection';
import CtaSection from '../components/CtaSection';
import Footer from '../components/Footer';
import { openAddModal, selectCategoryCounts, setSelectedCategory } from '../store/appSlice';
import { pathForCategory } from '../utils/categories';

// Public landing page: reads live counts from Redux and routes visitors to the dashboard.
export default function LandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const resources = useSelector((state) => state.app.resources);
  const categoryCounts = useSelector(selectCategoryCounts);

  const goTo = useCallback(
    (path) => {
      navigate(path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const handleExplore = useCallback(() => goTo('/dashboard'), [goTo]);

  const handleSelectCategory = useCallback(
      (categoryName) => goTo(pathForCategory(categoryName)),
        [goTo]
  );

  const handleExploreAll = useCallback(() => {
    dispatch(setSelectedCategory('All Resources'));
  goTo('/dashboard');
}, [dispatch, goTo]);

const handleOpenAddModal = useCallback(() => dispatch(openAddModal()), [dispatch]);

return (
  <>
    <Hero onExplore={handleExplore} />
    <Features />
    <CategoriesSection onSelectCategory={handleSelectCategory} categoryCounts={categoryCounts} />
    <StatsSection resources={resources} />
    <CtaSection onExplore={handleExploreAll} />
    <Footer onSelectCategory={handleSelectCategory} onOpenAddModal={handleOpenAddModal} />
  </>
);
}
