import React from 'react';
import StudyTodo from '../components/StudyTodo';
import FocusTimer from '../components/FocusTimer';
import DailyCounter from '../components/DailyCounter';
import './StudyPage.css';

export default function StudyPage() {
  return (
    <section className="study-page" aria-labelledby="study-title">
      <div className="study-page-container">
        <p className="study-kicker">MY STUDY SPACE</p>
        <h1 id="study-title">Plan and track your week</h1>
        <div className="study-grid">
          <StudyTodo />
          <FocusTimer />
          <DailyCounter />
        </div>
      </div>
    </section>
  );
}
