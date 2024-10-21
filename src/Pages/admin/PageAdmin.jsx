import React, { useState } from 'react'
import CompNavbarAdmin from '@/Components/Navbar/CompNavbarAdmin'
import CompMenuAdmin from '@/Components/LateralMenu/CompMenuAdmin'
import DashboardAdmin from './ViewDashboard'
import ViewDocentes from './viewDocentes'
import ViewStudents from './ViewStudents'
import CreateCourse from './modalCreateCourse'
import CreateBook from './modalCreateLibro'
import CreateAsignature from './modalCreateAsignature'

const Admin = () => {
	const [activeView, setActiveView] = useState('dashboard')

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
		<div className='flex'>
			<CompMenuAdmin setActiveView={setActiveView} activeView={activeView} />
			<div className='ml-64 h-screen'>
				<CompNavbarAdmin />
				<div className='pt-16 p-4 '>{renderActiveView()}</div>
			</div>
		</div>
	)
}

export default Admin
