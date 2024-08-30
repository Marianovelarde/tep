import { Colors } from '@/utils/Colors'
import {
	Box,
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Paper,
	Select,
	Stack,
} from '@mui/material'
import img1 from '@/assets/modalMedia/A1/unit-7/page-3/image1.svg'
import img2 from '@/assets/modalMedia/A1/unit-7/page-3/image2.svg'
import img3 from '@/assets/modalMedia/A1/unit-7/page-3/image3.svg'
import img4 from '@/assets/modalMedia/A1/unit-7/page-3/image4.svg'
import img5 from '@/assets/modalMedia/A1/unit-7/page-3/image5.svg'
import img6 from '@/assets/modalMedia/A1/unit-7/page-3/image6.svg'
import img7 from '@/assets/modalMedia/A1/unit-7/page-3/image7.svg'
import img8 from '@/assets/modalMedia/A1/unit-7/page-3/image8.svg'
import img9 from '@/assets/modalMedia/A1/unit-7/page-3/image9.svg'


const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9]

export default function ExerciseButtonSelect({ answers, fx, options }) {
	return (
		<>
			{Object.keys(answers).map(
				(key, index) =>
					key[index] == undefined && ( // fix MUI
						<Box
							key={key}
							sx={{
								display: 'flex',
								flexDirection: 'column',
								alignItems: 'center',
								width: '230px',
								gap: '.5rem',
							}}
						>
							<img
								src={images[index - 1]}
								alt={`img${index - 1}`}
								style={{
									height: '80px',
									background: Colors.lightGray.main,
									filter: 'drop-shadow(0 3px 5px rgba(50,50,50,0.25))',
									borderRadius: '50%',
								}}
							/>

							<FormControl required>
								<InputLabel
									id={`select-required-${key}`}
									sx={{ color: Colors.lightGray.main }}
								>
									{key}
								</InputLabel>
								<Select
									labelId={`select-required-label-${key}`}
									id={`select-required-${key}`}
									value={key[index]}
									label='click me!'
									onChange={(event) => fx(key, event.target.value)}
									autoWidth={true}
									variant='standard'
									sx={{ textAlign: 'center' }}
								>
									<MenuItem value='' divider={true}>
										<em>None</em>
									</MenuItem>
									{Object.keys(options).map((key) => (
										<MenuItem key={key} value={options[key]} divider={true}>
											{options[key]}
										</MenuItem>
									))}
								</Select>
								<Stack direction='row' sx={{ justifyContent: 'space-between' }}>
									<FormHelperText sx={{ color: Colors.blue.main }}>
										Click me!
									</FormHelperText>
									<FormHelperText sx={{ color: 'tomato' }}>
										* Required
									</FormHelperText>
								</Stack>
							</FormControl>
						</Box>
					),
			)}
		</>
	)
}
