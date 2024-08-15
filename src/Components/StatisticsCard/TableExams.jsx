import React, { useState } from 'react'
import { useSelector } from 'react-redux'
import { selectExams } from '../../Redux/Slices/examsSlice'
import {
	Box,
	Table,
	TableBody,
	TableCell,
	TableHead,
	TableRow,
	Pagination,
	useMediaQuery,
} from '@mui/material'
import { useTheme } from '@emotion/react'

export default function TableExams() {
	const exams = useSelector(selectExams)
	const [page, setPage] = useState(1)

	const itemsPerPage = 5
	const totalPages = Math.ceil(exams.length / itemsPerPage)

	const handlePageChange = (event, value) => {
		setPage(value)
	}

	const theme = useTheme()
	const isDesktop = useMediaQuery(theme.breakpoints.up('md'))

	return (
		<Box>
			<Table
				sx={{
					borderCollapse: 'collapse',
					backgroundColor: '#FFFFFF',
					borderRadius: '8px',
				}}
			>
				<TableHead>
					<TableRow>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Nombre del examen
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Profesor
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Fecha de realización
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Respuestas correctas
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Respuestas incorrectas
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Total respuestas
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Calificación
						</TableCell>
						<TableCell
							sx={{
								border: '1px solid rgba(224, 224, 224, 1)',
								color: '#164773',
								fontWeight: '600',
								fontSize: '16px',
								lineHeight: '19.5px',
							}}
						>
							Estado
						</TableCell>
					</TableRow>
				</TableHead>
				<TableBody>
					{exams
						.slice((page - 1) * itemsPerPage, page * itemsPerPage)
						.map((exam) => (
							<TableRow key={exam.id}>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.examName}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.professor}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.examDate}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.correctAnswers}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.incorrectAnswers}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.totalAnswers}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.score}
								</TableCell>
								<TableCell
									sx={{
										border: '1px solid rgba(224, 224, 224, 1)',
										color: '#000000',
										fontWeight: '600',
										fontSize: '14px',
										lineHeight: '17.07px',
									}}
								>
									{exam.status}
								</TableCell>
							</TableRow>
						))}
				</TableBody>
			</Table>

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
