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
import img1 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_1.webp'
import img2 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_2.webp'
import img3 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_3.webp'
import img4 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_4.webp'
import img5 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_5.webp'
import img6 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_6.webp'
import img7 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_7.webp'
import img8 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_8.webp'
import img9 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_9.webp'
import img10 from '@/assets/modalMedia/A1/unit-3/page-5/modal_10_10.webp'

const images = [img1, img2, img3, img4, img5, img6, img7, img8, img9, img10]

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
									borderRadius: '10px',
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
