import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectActivities } from '../../Redux/Slices/tableActivitiesSlice'
import ActivitiesCard from './ActivitiesCard'
import { Box, Pagination, useMediaQuery } from '@mui/material'
import { useTheme } from '@emotion/react'
import { ActivitiesCardMobile } from '..'

export default function ActivitiesCardContainer() {
	const activities = useSelector(selectActivities)
	const [page, setPage] = useState(1)

	const itemsPerPage = 2
	const totalPages = Math.ceil(activities.length / itemsPerPage)

	const handlePageChange = (event, value) => {
		setPage(value)
	}

	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box>
			<Box sx={{ display: isDesktop ? 'block' : 'none' }}>
				{activities
					.slice((page - 1) * itemsPerPage, page * itemsPerPage)
					.map((activity) => (
						<ActivitiesCard key={activity.id} {...activity} />
					))}
			</Box>
			<Box sx={{ display: isDesktop ? 'none' : 'block' }}>
				{activities
					.slice((page - 1) * itemsPerPage, page * itemsPerPage)
					.map((activity) => (
						<ActivitiesCardMobile key={activity.id} {...activity} />
					))}
			</Box>

			<Box sx={{ display: 'flex', justifyContent: 'center', marginTop: 2 }}>
				<Pagination
					count={totalPages}
					page={page}
					onChange={handlePageChange}
					variant='outlined'
					shape='rounded'
					sx={{
						mb: 2,
						'& .MuiPaginationItem-root': {
							borderRadius: '6px',
							backgroundColor: 'white',
							color: '#000000',
							border: 'none',
						},
						'& .MuiPaginationItem-ellipsis': {
							color: '#000000',
						},
						'& .MuiPaginationItem-page.Mui-selected': {
							backgroundColor: 'white',
							border: '1px solid #164773',
							color: 'black',
						},
						'& .MuiPaginationItem-previousNext': {
							borderRadius: '16px',
							color: '#344054',
						},
					}}
				/>
			</Box>
		</Box>
	)
}
