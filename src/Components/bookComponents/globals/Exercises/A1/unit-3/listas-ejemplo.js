const {
	FormControl,
	InputLabel,
	Select,
	MenuItem,
	FormHelperText,
} = require('@mui/material')

;

<FormControl required sx={{ m: 1, minWidth: 120 }}>
	<InputLabel id='demo-simple-select-required-label'>Age</InputLabel>
	<Select
		labelId='demo-simple-select-required-label'
		id='demo-simple-select-required'
		value={age}
		label='Age *'
		onChange={handleChange}
	>
		<MenuItem value=''>
			<em>None</em>
		</MenuItem>
		<MenuItem value={10}>Ten</MenuItem>
		<MenuItem value={20}>Twenty</MenuItem>
		<MenuItem value={30}>Thirty</MenuItem>
	</Select>
	<FormHelperText>Required</FormHelperText>
</FormControl>
