import ParagraphModal from "@/Components/bookComponents/globals/ParagraphModal";
import { Colors } from "@/utils/Colors";
import { Button } from "@mui/material";
import * as style from '../../../ModalStyle-pseudoclass.module.css'

export default function ExerciseButton({ q, idx, ans, fx }) {
	return (
		<>
			<Button
				sx={{
					background:
						ans[idx + 1] == q
							? Colors.bookA2Square.cyan
							: 'transparent',
				}}
				className={style.buttonText}
				onClick={() => fx(idx + 1, q)}
			>
				<ParagraphModal margin='0.15rem' bold={true}>
					{q}
				</ParagraphModal>
			</Button>
		</>
	)
}
