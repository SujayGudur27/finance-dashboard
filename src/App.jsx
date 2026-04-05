import Layout from './components/layout/Layout';
import DashboardPage from './components/pages/DashboardPage';
import TransactionsPage from './components/pages/TransactionsPage';
import InsightsPage from './components/pages/InsightsPage';
import useStore from './store/useStore';

function App() {
  const activeView = useStore(s => s.activeView);

  return (
    <Layout>
      {activeView === 'dashboard' && <DashboardPage />}
      {activeView === 'transactions' && <TransactionsPage />}
      {activeView === 'insights' && <InsightsPage />}
    </Layout>
  );
}

export default App;
