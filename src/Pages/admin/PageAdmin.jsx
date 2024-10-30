import { lazy, Suspense, useEffect, useState } from 'react'
import CompNavbarAdmin from '@/Components/Navbar/CompNavbarAdmin'
import CompMenuAdmin from '@/Components/LateralMenu/CompMenuAdmin'
import DashboardAdmin from './ViewDashboard'

// Lazy load de los componentes que no se van a renderizar en el main
const ViewDocentes = lazy(() => import('./viewDocentes'));
const ViewStudents = lazy(() => import('./ViewStudents'));
const ViewCreateUser = lazy(() => import('./ViewCreateUser'));
const CreateCourse = lazy(() => import('./modalCreateCourse'));
const CreateBook = lazy(() => import('./modalCreateLibro'));
const CreateAsignature = lazy(() => import('./modalCreateAsignature'));

import { Box, Drawer, useMediaQuery, useTheme, CircularProgress } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';
import { useDispatch, useSelector } from 'react-redux';
import { useGetLevelsQuery } from '@/Redux/Slices/levelsSlice';
import { selectToken } from '@/Redux/Slices/userSlice';

const Admin = () => {
	const [activeView, setActiveView] = useState('dashboard')
  const [toggleDrawer, setToggleDrawer] = useState(false);
  
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('md'))

  const handleCloseDrawer = () => {
    setToggleDrawer(false)
  }
  const handleActiveView = (view) => {
    setActiveView(view)
  }

	const renderActiveView = () => {
		switch (activeView) {
			case 'dashboard':
				return <DashboardAdmin setActiveView={handleActiveView} />
			case 'teacher':
				return <ViewDocentes setActiveView={handleActiveView}/>
			case 'createUser':
				return <ViewCreateUser role={activeView}/>
			case 'student':
				return <ViewStudents />
			case 'cursos':
				return <CreateCourse />
      case 'libros':
        return <CreateBook />
      case 'asignaturas':
        return <CreateAsignature />
			default:
				return <DashboardAdmin />
		}
	}
  
  const dispatch = useDispatch();
  // const levels = useSelector(listLevels);
  const token = useSelector(selectToken);
  const [shouldFetch, setShouldFetch] = useState(false); // Controla cuando iniciar la llamada API

  const { data: levelsData, error, isLoading } = useGetLevelsQuery(undefined, {
    skip: !shouldFetch, // No hacer la llamada hasta que el token esté disponible
  });
  
  useEffect(() => {
    // Esperar a que el token esté disponible
    if (token) {
      setShouldFetch(true); // Permite la llamada cuando el token esté presente
    }
  }, [token]); 
  useEffect(() => {
    if (levelsData) {
      console.log('levelsData', levelsData);
      dispatch({ type: 'levels', payload: levelsData.data });
    }
  }, [levelsData, dispatch]);

	return (
		<>
      {/* menú desplegable */}
      {isMobile && 
        <Drawer open={toggleDrawer} onClose={handleCloseDrawer}
          PaperProps={{
            sx: {
              width: "min(300px, 100%)",
              backgroundColor: 'white',
            },
          }}
          BackdropProps={{
            sx: {        
              backgroundColor:"rgba(255, 255, 255, 0.2)",
              backdropFilter: "blur(5px)",
              boxShadow: "none",
            },
          }}
        >
          <CloseIcon 
            sx={{ 
              position: 'absolute', 
              top: '20px', 
              right: '20px', 
              cursor: 'pointer', 
              zIndex: 10,           
            }}
            onClick={handleCloseDrawer} 
          />
          <CompMenuAdmin setActiveView={setActiveView} activeView={activeView} handleCloseDrawer={handleCloseDrawer} />
        </Drawer>
      }
      {/* contenedor de toda la pagina */}
      <Box sx={{
        display: {xs: 'flex', md: 'grid'},
        gridTemplateColumns: {xs: '1fr', md: 'auto 1fr'},
        width: '100dvw', 
        height: '100dvh',
        overflow: 'hidden',
      }}>
        {/* panel lateral izquierdo */}        
        {!isMobile && <CompMenuAdmin setActiveView={setActiveView} activeView={activeView} handleCloseDrawer={handleCloseDrawer}/>}
                
        
        {/* panel principal (en desktop a la derecha) */}
        <Box sx={{flex: 1, width: {xs: '100dvw', md: '100%'}, height: '100%',}}>
          {/* barra de navegación */}
          <CompNavbarAdmin setToggleDrawer={setToggleDrawer} toggleDrawer={toggleDrawer}/>

          {/* vista activa que renderiza según estado */}
          <Suspense fallback={<CircularProgress size={50} />}>
            <Box sx={{flex: 1, overflowX: 'hidden', overflowY: 'auto', height: 'calc(100dvh - 64px)'}}>
              {renderActiveView()}
            </Box>
          </Suspense>
        </Box>
      </Box>
		</>
	)
}

export default Admin
