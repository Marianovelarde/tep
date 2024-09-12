import { FrontBackContext } from '@/utils/FrontBackContext'
import { useContext, useEffect, useState } from 'react'

export default function useGetCorrectAnswers({ exercise }) {
	const { getCorrectAnswers } = useContext(FrontBackContext)
	const [data, setData] = useState([])

	useEffect(() => {
		const response = getCorrectAnswers(exercise)
		response.then((res) => {
			const dataArray = res.data
			setData(dataArray)            
		})
	}, [])

	return { data }
}
