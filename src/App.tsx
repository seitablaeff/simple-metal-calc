import { CssBaseline } from '@mui/material';
import AppLayout from './component/AppLayout';
import useMainStore from './store/store';
import { useEffect } from 'react';
import './styles/App.css';

function App() {
  const loadCalculations = useMainStore((state) => state.loadCalculations);
  const loadGroups = useMainStore((state) => state.loadGroups);
  const loadSubgroups = useMainStore((state) => state.loadSubgroups);

  useEffect(() => {
    loadCalculations();
    loadGroups();
    loadSubgroups();
  }, []);
  

  return (
    <>
    <CssBaseline>
      <AppLayout />
      {/* <DevPage/> */}
    </CssBaseline>
    </>
  )
}

export default App
