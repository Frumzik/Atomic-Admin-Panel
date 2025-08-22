import './App.css';
import { Routes, Route, Navigate } from 'react-router-dom';
import RequestPage from '../../pages/RequestsPage/Request';
import ServicePage from '../../pages/ServicePage/servicePage';
import ReviewsPage from '../../pages/ReviewPage/ReviewPage';
import CategoriesJournalPage from '../../pages/CategoriesJournalPage/CategoriesJournalPage';
import CasesPage from '../../pages/CasesPage/CasesPage';
import ArticlesPage from '../../pages/ArticlesPage/ArticlesPage';
import CreateCase from '../../pages/CreateCases/CreateCases';
import CreateArticles from '../../pages/CreateArticles/CreateArticles';
import AuthPAge from '../../pages/AuthPage/Auth';

const App = () => {
  return (
    <div className="app">
      <Routes>
        <Route path="/" element={<Navigate to="/requests" replace />} />
        <Route path="/requests" element={<RequestPage />} />
        <Route path="/brief" element={<RequestPage />} />
        <Route path="/service" element={<ServicePage />} />
        <Route path="/category" element={<ServicePage />} />
        <Route path="/technology" element={<ServicePage />} />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="/categories-journal" element={<CategoriesJournalPage />} />
        <Route path="/cases" element={<CasesPage />} />
        <Route path="/articles" element={<ArticlesPage />} />
        <Route path="/cases/new" element={<CreateCase />} />
        <Route path="/cases/:id/edit" element={<CreateCase />} />
        <Route path="/articles/new" element={<CreateArticles />} />
        <Route path="/articles/:id/edit" element={<CreateArticles />} />
        <Route path="/auth" element={<AuthPAge />} />
      </Routes>
    </div>
  );
};

export default App;

