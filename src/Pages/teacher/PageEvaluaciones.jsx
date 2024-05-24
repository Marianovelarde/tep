import { Box } from '@mui/material'
import React from 'react'
import CompTablaEstudiantes from '../../Components/Tables/CompTablaEstudiantes'
import CompSelectTable from '../../Components/Tables/CompSelectTable'

export default function PageEvaluaciones  () {
  return (
    <Box sx={{alignItems:'center',margin:'10% auto'}} >
        <CompSelectTable/>
        <CompTablaEstudiantes />
        
    </Box>
  )
}
//componente que no esta siendo usado , cambiado x Pages/PageEvaluaciones