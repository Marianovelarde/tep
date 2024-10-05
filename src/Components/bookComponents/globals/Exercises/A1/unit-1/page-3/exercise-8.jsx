import Box from '@mui/material/Box'
import ModalContainer from '@/Components/ModalExercises/ModalContainer';
import * as React from 'react'
import {Typography} from '@mui/material'
import australia from '@/assets/modalMedia/A1/unit-1/exercise8/1.png'
import mexico from '@/assets/modalMedia/A1/unit-1/exercise8/2.png'
import switzerland from '@/assets/modalMedia/A1/unit-1/exercise8/3.png'
import canada from '@/assets/modalMedia/A1/unit-1/exercise8/4.png'
import japan from '@/assets/modalMedia/A1/unit-1/exercise8/5.png'
import brazil from '@/assets/modalMedia/A1/unit-1/exercise8/6.png'
import egypt from '@/assets/modalMedia/A1/unit-1/exercise8/7.png'
import italy from '@/assets/modalMedia/A1/unit-1/exercise8/8.png'
import india from '@/assets/modalMedia/A1/unit-1/exercise8/9.png'
import kenya from '@/assets/modalMedia/A1/unit-1/exercise8/10.png'
import audio from '@/assets/modalMedia/A1/unit-1/exercise4/exercise4.mp3'

const formId = 'a1-u1-p3-e8'
const exerciseNum = 8
const exerciseTitle = '8.- Pronunciation Exercise: Stressed Syllables'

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

	return (
		<Box sx={{ paddingLeft: '2rem', gap: '3rem', paddingY: '2rem', overflowY: 'auto', maxHeight: '60vh' }}>
			<Typography sx={{ fontSize: '1rem', fontWeight: 400, lineHeight: '1.25rem' }}>
				Listen carefully and repeat the names of these countries. Pay close attention to the stressed syllables, which are marked in bold.
			</Typography>

			
			{/*El cliente aun no nos ha especificado si este modal contendra un audio,
			 por lo tanto es solo por si debe ser usado en un futuro*/}
			<audio	
				style={{ width: '100%', marginTop: '.5rem', marginBottom: '.5rem' }}	
					autoPlay
					controls
					controlsList='nodownload'
					src={audio}
				></audio> 
			
			<Box sx={{ display: 'flex',flexWrap:'wrap',columnGap:'1rem',rowGap:'2rem',justifyContent:'center' }}>

				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={australia} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>1. Aus</b>tralia
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={mexico} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>2. Mex</b>ico
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={switzerland} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>3.</b> Switzer<b>land</b>
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={canada} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>4. Can</b>ada
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={japan} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>5. Ja</b>pan
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={brazil} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>6. Bra</b>zil
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={egypt} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>7. E</b>gypt
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={italy} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>8. It</b>aly
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={india} alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>9. In</b>dia
						</Typography>
					</Box>
				</Box>
				<Box sx={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '0.25rem' }}>
					<img style={{ width: '4.375rem', height: '4.25rem',marginRight:'1rem' }} src={kenya } alt="" />
					<Box sx={{ width: '7rem', height: '2.5rem', borderRadius: '1.25rem', border: '1px solid #000000', paddingLeft: '0.75rem', display: 'flex', alignItems: 'center' }}>
						<Typography sx={{ fontSize: '0.875rem', fontWeight: 400, lineHeight: '1rem' }}>
							<b>10. Ken</b>ya
						</Typography>
					</Box>
				</Box>
			</Box>

		</Box>
	)
}