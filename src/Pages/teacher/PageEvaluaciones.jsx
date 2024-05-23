import { Box } from '@mui/material'
import React from 'react'
import CompTablaEstudiantes from '../../Components/tabla/CompTablaEstudiantes'
import CompSelectTable from '../../Components/tabla/CompSelectTable'

export default function PageEvaluaciones  () {
  return (
    <Box sx={{alignItems:'center',margin:'10% auto'}} >
        <CompSelectTable/>
        <CompTablaEstudiantes />
        
    </Box>
  )
}
