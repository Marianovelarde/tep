import { Colors } from '@/utils/Colors'
import {
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Stack,
} from '@mui/material'
import styles from './exercise.module.css'

export default function ExerciseButtonSelect({ item, answers, fx, options }) {
	console.log('item', item)

	return (
		<>
			{Object.keys(answers).map(
				(key, index) =>
					key[index] == undefined && ( // fix MUI
						<>
							<div key={index} className={styles.item}>
								<div className={styles.imageContainer}>
									<img src={`/modals/unit-5/${item[index]?.urlImage}`} alt='' />
								</div>
								<p className={styles.titleItem}>
									<strong>{item[index]?.letter}. </strong>
									{item[index]?.title}
								</p>

								<FormControl key={key} required>
									<InputLabel
										id={`select-required-${key}`}
										sx={{ color: Colors.lightGray.main }}
									>
										Object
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
									<Stack
										direction='row'
										sx={{ justifyContent: 'space-between' }}
									>
										<FormHelperText sx={{ color: Colors.blue.main }}>
											Click me!
										</FormHelperText>
										<FormHelperText sx={{ color: 'tomato' }}>
											* Required
										</FormHelperText>
									</Stack>
								</FormControl>
							</div>
						</>
					),
			)}
		</>
	)
}
