import { Colors } from '@/utils/Colors'
import {
	Box,
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Stack,
} from '@mui/material'


export default function ExerciseButtonSelect({ answers, fx, options, images, inputValues }) {
	
	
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
										<MenuItem key={key} value={inputValues[key]} divider={true}>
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
