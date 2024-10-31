import {
	Grid,
	Box,
	MenuItem,
	Select,
	Stack,
	useMediaQuery,
} from '@mui/material'
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB'
import { useState } from 'react'
import ModalContainer from '@/Components/ModalExercises/ModalContainer'
import useInput from '../../../useInput'
/* import img1 from '@/assets/modalMedia/A1/unit-7/page-3/image1.svg'
import img2 from '@/assets/modalMedia/A1/unit-7/page-3/image2.svg'
import img3 from '@/assets/modalMedia/A1/unit-7/page-3/image3.svg'
import img4 from '@/assets/modalMedia/A1/unit-7/page-3/image4.svg'
import img5 from '@/assets/modalMedia/A1/unit-7/page-3/image5.svg'
import img6 from '@/assets/modalMedia/A1/unit-7/page-3/image6.svg'
import img7 from '@/assets/modalMedia/A1/unit-7/page-3/image7.svg'
import img8 from '@/assets/modalMedia/A1/unit-7/page-3/image8.svg'
import img9 from '@/assets/modalMedia/A1/unit-7/page-3/image9.svg' */
import img1 from '@/assets/modalMedia/A1/unit-7/page-3/image1.webp'
import img2 from '@/assets/modalMedia/A1/unit-7/page-3/image2.webp'
import img3 from '@/assets/modalMedia/A1/unit-7/page-3/image3.webp'
import img4 from '@/assets/modalMedia/A1/unit-7/page-3/image4.webp'
import img5 from '@/assets/modalMedia/A1/unit-7/page-3/image5.webp'
import img6 from '@/assets/modalMedia/A1/unit-7/page-3/image6.webp'
import img7 from '@/assets/modalMedia/A1/unit-7/page-3/image7.webp'
import img8 from '@/assets/modalMedia/A1/unit-7/page-3/image8.webp'
import img9 from '@/assets/modalMedia/A1/unit-7/page-3/image9.webp'
import img10 from '@/assets/modalMedia/A1/unit-7/page-3/image10.webp'

const formId = 'a1-u7-p3-e6'
const exerciseNum = 6
const exerciseTitle =
	'6.- Label the vocabulary words related to shopping and fashion with the corresponding images'

export default function BasicModal({ exercise }) {
	const [open, setOpen] = useState(false)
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
		/>
	)
}

export function Content() {
	const options = {
		1: 'A dress',
		2: 'A pair of shoes',
		3: 'A shopping bag',
		4: 'A shirt',
		5: 'A pair of trousers',
		6: 'A coat',
		7: 'A hat',
		8: 'A skirt',
		9: 'A blouse',
		10: 'A jacket',
	}

	const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10]

	const answersList = {
		0: null,
		1: '',
		2: '',
		3: '',
		4: '',
		5: '',
		6: '',
		7: '',
		8: '',
		9: '',
	}

	const [answers, changeAnswers] = useInput({ answersList })
	const isSmallScreen = useMediaQuery((theme) => theme.breakpoints.down('sm'))

	return (
		<Stack sx={{
			marginTop: '1rem',
			gap: '1rem',
			height: isSmallScreen ? '70vh' : 'auto',
			overflowY: 'auto',
		}}>
			<FormPostToDB
				formId={formId}
				objectAnswers={answers}
				exerciseNum={exerciseNum}
			>
				<Grid container spacing={2} sx={{ padding: '0.5rem' }} columns={10}>
					{images.map((image, index) => (
						<Grid item xs={10} sm={2} key={index}>
							<Box
								sx={{
									display: 'flex',
									flexDirection: 'column',
									alignItems: 'center',
								}}
							>
								
								<img
									src={image}
									alt={`Exercise ${index + 1}`}
									/* style={{ width: '80%', height: '5rem', marginBottom: '1rem' }} */
									style={{ width: '70%', height: 'auto', marginBottom: '1rem' }}
								/>

								<Select
									value={answers[index + 1]}
									onChange={(event) =>
										changeAnswers(index + 1, event.target.value)
									}
									displayEmpty
									small
									variant='outlined'
									sx={{ marginBottom: '1rem', width: '100%', /*  '& .MuiInputBase-root MuiOutlinedInput-root MuiInputBase-colorPrimary  css-h3oqa4-MuiInputBase-root-MuiOutlinedInput-root-MuiSelect-root': {minWidth: '170px'} */ }}
									style={{minWidth: 170} }
								>
									<MenuItem 
									  value='' disabled
										sx={{ width: '90%', fontSize: '0.8rem',
									}}
									>
										Select an option
									</MenuItem>

									{Object.entries(options).map(([key, value]) => (
										<MenuItem key={key} value={value}>
											{value}
										</MenuItem>
									))}
								</Select>
							</Box>
						</Grid>
					))}
				</Grid>
			</FormPostToDB>
		</Stack>
	)
}
