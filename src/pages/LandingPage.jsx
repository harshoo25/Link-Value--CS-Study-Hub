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

export default function LandingPage() {
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const resources = useSelector((state) => state.app.resources);
  const categoryCounts = useSelector(selectCategoryCounts);

  const scrollTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

  const handleExplore = useCallback(() => {
    navigate('/dashboard');
    scrollTop();
  }, [navigate]);

  const handleSelectCategory = useCallback(
    (name) => {
      navigate(pathForCategory(name));
      scrollTop();
    },
    [navigate]
  );

  const handleExploreAll = useCallback(() => {
    dispatch(setSelectedCategory('All Resources'));
    navigate('/dashboard');
    scrollTop();
  }, [dispatch, navigate]);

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
