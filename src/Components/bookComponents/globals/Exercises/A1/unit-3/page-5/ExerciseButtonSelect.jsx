import { Colors } from '@/utils/Colors'
import {
	FormControl,
	FormHelperText,
	InputLabel,
	MenuItem,
	Select,
	Stack,
} from '@mui/material'

export default function ExerciseButtonSelect({ answers, fx, options }) {
	return (
		<>
			{Object.keys(answers).map(
				(key, index) =>
					key[index] == undefined && ( // fix MUI
						<FormControl key={key} required sx={{ width: '20%' }}>
							<InputLabel id={`select-required-${key}`}>{key}</InputLabel>
							<Select
								labelId={`select-required-label-${key}`}
								id={`select-required-${key}`}
								value={ key[index]}
								label='click me!'
								onChange={(event) => fx(key, event.target.value)}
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
					),
			)}
		</>
	)
}
