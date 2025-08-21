import { CssBaseline } from '@mui/material';
import AppLayout from './component/AppLayout';
import useMainStore from './store/store';
import { useEffect } from 'react';

function App() {
  const setAllCalculations = useMainStore((state) => state.setAllCalculations);
  const setAllGroups= useMainStore((state) => state.setAllGroups);

  useEffect(() => {
    setAllCalculations();
    setAllGroups();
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
