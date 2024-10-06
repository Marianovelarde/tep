import * as React from 'react'
import Box from '@mui/material/Box'
import {Typography} from '@mui/material'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p2-e3.2'
const exerciseNum = '3.2'
const exerciseTitle = '3.2- Grammar Focus: it’s/it’s not'

export default function BasicModal({ exercise }) {
	// ESTO ES UN EJEMPLO
	const [open, setOpen] = React.useState(false)
	const handleClose = () => setOpen(false)
	const handleClick = () => setOpen(true)
	return (
		<ModalContainer
			open={open}
			handleClick={handleClick}
			handleClose={handleClose}
			exercise={exercise}
			exerciseTitle={exerciseTitle}
			Content={Content}
			formId={formId}
			exerciseNum={exerciseNum}
			sx={{ overflow: 'hidden' }}
		/>
	)
}

export function Content() {

	const actualAnswer = {
		1: null,
		2: null
	}
	const changeAnswer = (index, ans) => {
		if (ans.length == 0) {
			actualAnswer[index] = null
		} else {
			actualAnswer[index] = ans
		}		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingTop:'1rem',paddingBottom:'2rem' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, paddingLeft: '2rem',lineHeight:'1.25rem' }}>
			Rewrite the sentences using 'it's not':
			</Typography>
			<Box sx={{display:'flex',gap:'3rem',flexWrap:'wrap',height:'4rem',width:'100%',justifyContent:'center'}}>
				<Box sx={{display:'flex',flexDirection:'column',gap:'2rem', alignItems:'center'}}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',lineHeight:'1.25rem'}}><b>1.</b> It is a cloudy day.</Typography>
					<input onChange={e=>changeAnswer(1,e.target.value)} type="text" style={{border:0,borderBottom:'1px solid black',outline:'none',width:'8.625rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
                </Box>
                <Box sx={{display:'flex',flexDirection:'column',gap:'2rem', alignItems:'center'}}>
					<Typography sx={{fontWeight:400,fontSize:'1rem',lineHeight:'1.25rem'}}><b>2.</b> It is my jacket.</Typography>
					<input onChange={e=>changeAnswer(2,e.target.value)} type="text" style={{border:0,borderBottom:'1px solid black',outline:'none',width:'8.625rem',textAlign:'center',fontSize:'1rem',fontWeight:400,fontFamily:'Montserrat'}} />
                </Box>
			</Box>                    


		</Box>
	)
}