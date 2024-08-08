/* 
        # Modo de uso → Ver TableExample
 */

import { Colors } from '@/utils/Colors'
import {
	Table,
	TableBody,
	TableCell,
	TableContainer,
	TableHead,
	TableRow,
} from '@mui/material'
import ParagraphA2 from '../ParagraphA2/ParagraphA2'

export default function TablesA2({
	columns,
	rows,
	columnWidths,
	cellContent,
	tableWidth = '33.3rem',
	tableMargin = '1rem 25%',
	headPadding = '1rem',
	bodyPadding = '1rem',
}) {
	const border = 'solid #A3A1A1 1px'

	return (
		<div
			style={{
				display: 'inline-flex',
				backgroundColor: 'red',
				margin: tableMargin,
			}}
		>
			<TableContainer>
				<Table
					sx={{
						width: tableWidth,
						border: border,
						filter: 'drop-shadow(0 0 1px #444)',
						borderRadius: '15px', // Ajusta el valor según tus necesidades
						overflow: 'hidden', // Esto es importante para que el borde redondeado se aplique correctamente
					}}
				>
					<TableHead
						sx={{
							backgroundColor: Colors.bookA2Table.header,
							borderRadius: 12,
						}}
					>
						<TableRow>
							{columns.map((column, index) => (
								<TableCell
									key={index}
									sx={{
										width: columnWidths[index] || 'auto',
										border: border,
										padding: headPadding,
									}}
								>
									<ParagraphA2 bold={true} white={true}>
										{column}
									</ParagraphA2>
								</TableCell>
							))}
						</TableRow>
					</TableHead>
					<TableBody
						sx={{
							backgroundColor: Colors.bookA2Table.body,
						}}
					>
						{rows.map((row, rowIndex) => (
							<TableRow key={rowIndex}>
								{columns.map((column, colIndex) => (
									<TableCell
										key={colIndex}
										sx={{
											width: columnWidths[colIndex] || 'auto',
											border: border,
											padding: bodyPadding,
										}}
									>
										<ParagraphA2>{cellContent(rowIndex, colIndex)}</ParagraphA2>
									</TableCell>
								))}
							</TableRow>
						))}
					</TableBody>
				</Table>
			</TableContainer>
		</div>
	)
}
