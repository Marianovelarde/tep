import { Skeleton } from '@mui/material'

export default function PageSkeleton() {
	return (
		<Skeleton
			variant='rectangular'
			sx={{
				bgcolor: '#eee',
				height: '100%',
				width: '100%',
			}}
		/>
	)
}
