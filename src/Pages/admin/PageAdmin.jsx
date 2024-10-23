import { useState } from 'react'
import CompNavbarAdmin from '@/Components/Navbar/CompNavbarAdmin'
import CompMenuAdmin from '@/Components/LateralMenu/CompMenuAdmin'
import DashboardAdmin from './ViewDashboard'
import ViewDocentes from './viewDocentes'
import ViewStudents from './ViewStudents'
import CreateCourse from './modalCreateCourse'
import CreateBook from './modalCreateLibro'
import CreateAsignature from './modalCreateAsignature'
import { Box, Drawer, useMediaQuery, useTheme } from '@mui/material'
import CloseIcon from '@mui/icons-material/Close';

const Admin = () => {
	const [activeView, setActiveView] = useState('dashboard')
  const [toggleDrawer, setToggleDrawer] = useState(false);
  
  const theme = useTheme()
  const isMobile = useMediaQuery(theme.breakpoints.down('sm'))

  const handleCloseDrawer = () => {
    setToggleDrawer(false)
  }

	const renderActiveView = () => {
		switch (activeView) {
			case 'dashboard':
				return <DashboardAdmin setActiveView={setActiveView} />
			case 'docentes':
				return <ViewDocentes />
			case 'estudiantes':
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
      
      <Box sx={{display: 'flex', width: '100dvw',}}>
        {/* panel lateral izquierdo */}
        <Box>
          {!isMobile && <CompMenuAdmin setActiveView={setActiveView} activeView={activeView} />}
        </Box>        
        
        {/* panel principal (en desktop a la derecha) */}
        <Box >
          {/* barra de navegación */}
          <CompNavbarAdmin setToggleDrawer={setToggleDrawer} toggleDrawer={toggleDrawer}/>

          {/* vista activa que renderiza según estado */}
          <Box>{renderActiveView()}</Box>
        </Box>
      </Box>
		</>
	)
}

export default Admin
