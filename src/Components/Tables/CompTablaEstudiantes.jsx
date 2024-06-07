import { Table, TableBody, TableCell, TableContainer, TableHead, TableRow, Box, Typography, Stack } from '@mui/material';
import { styled } from '@mui/system';

const columns = [
    { field: 'id', headerName: 'N°', width: 70 },
    { field: 'firstName', headerName: 'Estudiantes', width: 130 },
    { field: 'age', headerName: 'Comprehension %', type: 'number', width: 150 },
    { field: 'lastName', headerName: 'Grammar %', width: 130 },
    { field: 'fullName', headerName: 'Vocabulary Drills %', width: 180 },
    { field: 'pronunciation', headerName: 'Pronunciation %', width: 160 },
    { field: 'classParticipation', headerName: 'Class Participation %', width: 200 },
    { field: 'portfolio', headerName: 'Portfolio %', width: 130 },
    { field: 'fluency', headerName: 'Fluency %', width: 120 },
    { field: 'prom', headerName: 'PROM.', width: 100 },
    { field: 'accum', headerName: 'ACUM %', width: 120 },
    { field: 'inas', headerName: 'INAS.', width: 100 },
];

const rows = [
    { id: 1, lastName: '', firstName: '', age: '' },
    { id: 2, lastName: '', firstName: '', age: '' },
    { id: 3, lastName: '', firstName: '', age: '' },
    { id: 4, lastName: '', firstName: '', age: '' },
    { id: 5, lastName: '', firstName: '', age: '' },
    { id: 6, lastName: '', firstName: '', age: '' },
    { id: 7, lastName: '', firstName: '', age: '' },
    { id: 8, lastName: '', firstName: '', age: '' },
    { id: 9, lastName: '', firstName: '', age: '' },
];

const CustomScrollbarTableContainer = styled(TableContainer)`
  ::-webkit-scrollbar {
    height: 12px;
  }

  ::-webkit-scrollbar-thumb {
    background-color: #C8C6C6;
    border-radius: 10px;
    max-width: 5x;
  }

  ::-webkit-scrollbar-thumb:hover {
    background: #164773;
    width:'25px'
  }

  ::-webkit-scrollbar-track {
    background: #e4e4f4;
  }

  ::-webkit-scrollbar-corner {
    background: transparent;
  }

  ::-webkit-scrollbar-button {
    display: none;
   
  }
`;

const DataTable = () => {
    return (
        <Box sx={{  overflowX: 'auto' ,maxWidth:{md:'1620px'},border:'1px solid Lightgray',borderRadius:'12px',overflowX:'none'}}>
          
          <Stack sx ={{width:'100%',padding:'20px',}} >

            <Typography
                sx={{
                    textAlign: 'center',
                    fontFamily: 'Montserrat',
                    fontSize: { xs: '16px', md: '20px' },
                    fontWeight: 800,
                    lineHeight: '24.38px',
                    color: '#164773',
                    p:'10px'
                   
                }}
                >
                Progress Report
            </Typography>
                </Stack>
            <CustomScrollbarTableContainer>
                <Table >
                    <TableHead>
                        <TableRow >
                            {columns.map((column) => (
                                <TableCell
                                    key={column.field}
                                    sx={{
                                        width: column.width,
                                        color: '#164773',
                                        fontFamily: 'Montserrat',
                                        fontWeight: 800,
                                        fontSize: { xs: '12px', md: '16px' },
                                        whiteSpace: 'nowrap',
                                        border:'1px solid lightgray',
                                      
                                       
                                    }}
                                >
                                    {column.headerName}
                                </TableCell>
                            ))}
                        </TableRow>
                    </TableHead>
                    <TableBody>
                        {rows.map((row) => (
                            <TableRow key={row.id}>
                                {columns.map((column) => (
                                    <TableCell
                                        key={column.field}
                                        sx={{
                                            width: column.width,
                                            border: 'none',
                                            color: '#164773',
                                            fontFamily: 'Montserrat',
                                            fontWeight: 600,
                                            fontSize: { xs: '12px', md: '16px' },
                                   
                                            borderRight:'1px solid lightgray'
                                        }}
                                    >
                                        {row[column.field]}
                                    </TableCell>
                                ))}
                            </TableRow>
                        ))}
                    </TableBody>
                </Table>
            </CustomScrollbarTableContainer>
        </Box>
    );
};

export default DataTable;
