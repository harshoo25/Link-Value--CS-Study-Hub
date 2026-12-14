import React, { useCallback } from 'react';
import { useDispatch } from 'react-redux';
import { Outlet, useNavigate } from 'react-router-dom';
import Footer from '../components/Footer';
import { openAddModal } from '../store/appSlice';
import { pathForCategory } from '../utils/categories';

export default function DashboardLayout() {
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleSelectCategory = useCallback(
    (name) => {
      navigate(pathForCategory(name));
      window.scrollTo({ top: 0, behavior: 'smooth' });
    },
    [navigate]
  );

  const handleOpenAddModal = useCallback(() => dispatch(openAddModal()), [dispatch]);

  return (
    <>
      <Outlet context={{ onSelectCategory: handleSelectCategory }} />
      <Footer onSelectCategory={handleSelectCategory} onOpenAddModal={handleOpenAddModal} />
    </>
  );
}
