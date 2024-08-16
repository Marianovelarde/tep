import Box from '@mui/material/Box';
import Modal from '@mui/material/Modal';
import * as React from 'react';
import QuizIcon from '@mui/icons-material/Quiz';
import { MenuItem, ListItemIcon, ListItemText, Typography } from '@mui/material';
import exerciseImage from 'C:/Users/Mary Cairo/Desktop/TEP-Frontend/src/assets/modalMedia/A1/unit-12/exercise1-unit-12.png';
import ModalExercises from '@/Components/ModalExercises/ModalExercises';
import { useState } from 'react';

const style = {
	position: 'absolute',
	top: '50%',
	left: '50%',
	transform: 'translate(-50%, -50%)',
	width: 400,
	height: 400,
	bgcolor: '#164773',
	boxShadow: 24,
	padding: '20px',
};

export default function BasicModal({ exercise }) {
	const [open, setOpen] = React.useState(false);
	const handleClose = () => setOpen(false);
	const handleClick = () => setOpen(true);

	return (
		<>
			<MenuItem onClick={handleClick}>
				<ListItemIcon>
					<QuizIcon fontSize='small' />
				</ListItemIcon>
				<ListItemText>{exercise.title}</ListItemText>
			</MenuItem>
			<Modal
				open={open}
				onClose={handleClose}
				aria-labelledby='modal-modal-title'
				aria-describedby='modal-modal-description'
			>
				<ModalExercises close={handleClose} Content={Content} exerciseTitle={'2.-READING:'} />
			</Modal>
		</>
	);
}

export function Content() {
	const [answer, setAnswer] = useState([]);

	const changeAnswer = (index, ans) => {
		const arrayAnswers = [...answer];
		arrayAnswers[index] = ans;
		setAnswer(arrayAnswers);
	};

	return (
		<Box sx={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', paddingTop: '1rem', paddingBottom: '2rem', maxHeight: '480px', overflowY: 'auto' }}>
			<Typography id='modal-modal-description' sx={{ mt: 2, fontSize: '12px', fontWeight: 500 }}>
				Read the following text and choose the correct option for each gap, focusing on the use of 'be going to' for future intentions.
			</Typography>
			<Box
				component='img'
				sx={{ width: '100%', height: 'auto', marginTop: '20px' }}
				alt='Madrid Image'
				src={exerciseImage}
			/>
			<Typography sx={{ fontWeight: 500, fontSize: '12px' }}>
				Yesterday, I met my friend Anna.
			</Typography>
			<Typography sx={{ fontWeight: 500, fontSize: '12px' }}>
				She is excited because she is making plans for the summer. Currently, she is taking Spanish lessons because she <b>(1)</b> 	____________ to travel to Spain. When I asked her about her itinerary, she mentioned she <b>(2)</b> _____________ visit Madrid first, as she <b>(3)</b> ___________ relatives there. She's unsure if she <b>(4)</b> ___________ stay with them or at a hotel. I was curious about whether she would travel alone, but she explained that she and her brother <b>(5)</b> ___________ go together.
			</Typography>
			<Typography sx={{ fontWeight: 500, fontSize: '12px' }}>
				They <b>(6)</b> ___________ also thinking about visiting other cities like Barcelona and Valencia. Anna confessed they <b>(7)</b> ___________ not decided on all the details yet. She <b>(8)</b> ___________ to start packing soon and <b>(9)</b> ___________ buy a travel guide. Lastly, she hopes they <b>(10)</b> ___________ have a great time.
			</Typography>

			<Box sx={{ display: 'flex', flexDirection: 'row', gap: '2rem', flexWrap: 'wrap', mt: 3 }}>
  
  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px', fontSize: '13px' }}>
      <b>1.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) is staying
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px', fontSize: '13px' }}>
      <b>2.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) are staying
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>3.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) is going to meet
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is meeting
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) is going to see
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px'}}>
      <b>4.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) are staying
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px, ',  fontSize: '13px' }}>
      <b>5.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) is
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>6.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) have
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>7.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) have
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>8.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) is
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>9.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) is
      </Typography>
    </Box>
  </Box>

  <Box sx={{ display: 'flex', alignItems: 'flex-start' }}>
    <Box sx={{ marginRight: '8px',  fontSize: '13px' }}>
      <b>10.</b>
    </Box>
    <Box sx={{ display: 'flex', flexDirection: 'column' }}>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        A) is going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        B) are going to
      </Typography>
      <Typography sx={{ fontSize: '12px', fontWeight: 500 }}>
        C) have
      </Typography>
    </Box>
  </Box>

</Box>

</Box>

	);
}
