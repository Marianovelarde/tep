import TablesA2 from './TablesA2'

// Se quito la exportación para que no se cargue como un componente
function TableExample () {
	const columns = ['Title_col_1', 'Title_col_2', 'Title_col_3']
	const rows = new Array(5).fill(null) // cantidad de filas
	const columnWidths = ['10%', '30%', '60%'] // ancho de cada columna en porcentajes (no admite rem), sí se omite el valor es auto por defecto

	const cellContent = (rowIndex, colIndex) => {
		const data = [
			['row1_cell_1', 'cell_2', 'cell_3'], // fila n
			['row2_cell_1', 'cell_2', 'cell_3'],
			['row3_cell_1', 'cell_2', 'cell_3'],
			['row4_cell_1', 'cell_2', 'cell_3'],
			['row5_cell_1', 'cell_2', 'cell_3'],
		]
		return data[rowIndex][colIndex]
	}

	return (
		<TablesA2
			// contenido
			columns={columns}
			rows={rows}
			columnWidths={columnWidths}
			cellContent={cellContent}
			// Cambio de estilos opcionales
			tableWidth='50rem' // por defecto es 33.3rem (533px)
			tableMargin='5rem 1rem' // por defecto es "1rem 25%" (centrado)
			headPadding='4rem' // por defecto es 1rem
			bodyPadding='2rem' // por defecto es 1rem
		/>
	)
}
