import * as React from 'react'
import Box from '@mui/material/Box'
import { Typography, Button } from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-2/img1.webp'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'

const formId = 'a1-u2-p6-e10'
const exerciseNum = '10'
const exerciseTitle = 'Listening Exercise: Numbers and Objects'


export default function BasicModal({ exercise }) {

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

	const [actualAnswer,setActualAnswer] =useState({
		1: null,
		2: null,
		3: null,
		4: null,
		5: null,
		6: null
	})
	const changeAnswer = (index, ans) => {
		const answers={...actualAnswer,[index]:ans}
		setActualAnswer(answers)		
		console.log(actualAnswer);
		
	}
	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '2rem',paddingY:'2rem',overflowY:'scroll',maxHeight:'65vh' }}>
			<Typography sx={{ fontSize: '16px', fontWeight: 400, paddingLeft: '2rem' }}>
			Choose true and false
			</Typography>
			<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'2rem'}}>
				<img style={{width:'25rem',height:'15rem'}} src={img1} id='img1' alt="describing a photo" />        
				<Box sx={{display:'flex',flexDirection:'column',alignItems:'center',gap:'1.5rem',width:'40rem'}}>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>1.</b> The colorful coffee table is in front of the sofa.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(1,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[1]==null ? 3 : (actualAnswer[1]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(1,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[1]==null ? 3 : actualAnswer[1]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>2.</b> The large bookshelf is next to the fireplace.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(2,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[2]==null ? 3 : (actualAnswer[2]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(2,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[2]==null ? 3 : actualAnswer[2]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>3.</b> The multicolored rug is under the coffee table.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(3,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[3]==null ? 3 : (actualAnswer[3]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(3,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[3]==null ? 3 : actualAnswer[3]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>4.</b> The vibrant sofa is across from the fireplace.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(4,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[4]==null ? 3 : (actualAnswer[4]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(4,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[4]==null ? 3 : actualAnswer[4]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>5.</b> The fireplace is to the left of the bookshelf.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(5,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[5]==null ? 3 : (actualAnswer[5]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(5,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[5]==null ? 3 : actualAnswer[5]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>
					<Box sx={{display:'flex',justifyContent:'space-between',width:'100%',alignItems:'center'}}>
						<Typography sx={{fontSize:'1rem',fontWeight:400,lineHeight:'1.25rem'}}>
							<b>6.</b> The room is illuminated by sunlight coming <br/>from behind the sofa.
						</Typography>
						<Box sx={{display:'flex',gap:'0.625rem'}}>
							<Button onClick={()=>changeAnswer(6,true)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#00C938',boxShadow:actualAnswer[6]==null ? 3 : (actualAnswer[6]==true && 0) }}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>True</Typography>
							</Button>
							<Button onClick={()=>changeAnswer(6,false)} sx={{height:'1.375rem',width:'5.5rem',borderRadius:'5px',bgcolor:'#FF462D',boxShadow:actualAnswer[6]==null ? 3 : actualAnswer[6]==false && 0}}>
								<Typography sx={{fontSize:'1rem',fontWeight:700,lineHeight:'1.25rem',color:'black'}}>False</Typography>
							</Button>
						</Box>
					</Box>

				</Box>
			</Box>


		</Box>
	)
}