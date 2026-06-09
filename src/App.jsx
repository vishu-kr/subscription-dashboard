import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import store from './store';
import AppLayout from './components/layout/AppLayout';
import Dashboard from './pages/Dashboard';
import Plans from './pages/Plans';
import Billing from './pages/Billing';

export default function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <AppLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/plans" element={<Plans />} />
            <Route path="/billing" element={<Billing />} />
          </Routes>
        </AppLayout>
      </BrowserRouter>
    </Provider>
  );
}
