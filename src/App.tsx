import { Navigate, Route, Routes } from 'react-router-dom';
import { PhoneFrame } from './components/PhoneFrame';
import { AppShell } from './components/AppShell';
import { useStore } from './store/AppStore';
import { Onboarding } from './pages/Onboarding';
import { Dashboard } from './pages/Dashboard';
import { Symptoms } from './pages/Symptoms';
import { Nutrition } from './pages/Nutrition';
import { Progress } from './pages/Progress';
import { More } from './pages/More';
import { DosePage } from './pages/DosePage';
import { ProductsPage } from './pages/ProductsPage';
import { ServiceDetail } from './pages/ServiceDetail';

export function App() {
  const { state } = useStore();

  return (
    <PhoneFrame>
      {!state.onboarded ? (
        <Onboarding />
      ) : (
        <Routes>
          <Route element={<AppShell />}>
            <Route path="/" element={<Dashboard />} />
            <Route path="/sintomas" element={<Symptoms />} />
            <Route path="/nutricao" element={<Nutrition />} />
            <Route path="/progresso" element={<Progress />} />
            <Route path="/mais" element={<More />} />
            <Route path="/dose" element={<DosePage />} />
            <Route path="/produtos" element={<ProductsPage />} />
            <Route path="/servico/:id" element={<ServiceDetail />} />
            <Route path="*" element={<Navigate to="/" replace />} />
          </Route>
        </Routes>
      )}
    </PhoneFrame>
  );
}
