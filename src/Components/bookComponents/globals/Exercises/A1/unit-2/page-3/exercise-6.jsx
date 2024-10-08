import { useState } from 'react';
import {
  Box,
  Typography,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Paper,
  useMediaQuery,
} from '@mui/material';
import FormPostToDB from '@/Components/bookComponents/globals/ModalHandler/FormPostToDB';
import ModalContainer from '@/Components/ModalExercises/ModalContainer';

const formId = 'a1-u2-p3-e6';
const exerciseNum = '6';
const exerciseTitle = '6.- Possessions and Common Objects';

export default function BasicModal({ exercise }) {
  const [open, setOpen] = useState(false);
  const handleClose = () => setOpen(false);
  const handleClick = () => setOpen(true);

  return (
    <ModalContainer
      open={open}
      handleClick={handleClick}
      handleClose={handleClose}
      exercise={exercise}
      exerciseTitle={exerciseTitle}
      Content={Content}
      formId={formId}
      exerciseNum={exerciseNum}
      sx={{ overflow: 'hidden' }}
    />
  );
}

export function Content() {
  const items = [
    { id: '1', name: 'Stapler' },
    { id: '2', name: 'Blackboard' },
    { id: '3', name: 'Desk' },
    { id: '4', name: 'Printer' },
    { id: '5', name: 'Pencil' },
    { id: '6', name: 'Whiteboard Marker' },
    { id: '7', name: 'Computer' },
    { id: '8', name: 'Globe' },
    { id: '9', name: 'Scissors' },
    { id: '10', name: 'Calculator' },
    { id: '11', name: 'Bookshelf' },
    { id: '12', name: 'Eraser' },
    { id: '13', name: 'Notebook' },
    { id: '14', name: 'Projector' },
    { id: '15', name: 'Paper Clips' }
  ];

  const [officeObjects, setOfficeObjects] = useState({});
  const [classroomObjects, setClassroomObjects] = useState({});
  const [availableItems, setAvailableItems] = useState(items);
  const [activeButtons, setActiveButtons] = useState(
    items.reduce((acc, item) => ({ ...acc, [item.id]: true }), {})
  );

  const [draggedItem, setDraggedItem] = useState(null);

  // Manejo de arrastre para desktop
  const handleDragStart = (event, item) => {
    event.dataTransfer.setData('item', JSON.stringify(item));
    setDraggedItem(item);
  };

  const handleDrop = (event, category) => {
    event.preventDefault();
    const item = draggedItem;

    if (category === 'office') {
      setOfficeObjects((prev) => ({ ...prev, [item.id]: item.name }));

      if (classroomObjects[item.id]) {
        setActiveButtons((prev) => ({ ...prev, [item.id]: false }));
      }
    } else if (category === 'classroom') {
      setClassroomObjects((prev) => ({ ...prev, [item.id]: item.name }));

      if (officeObjects[item.id]) {
        setActiveButtons((prev) => ({ ...prev, [item.id]: false }));
      }
    }
  };

  const handleDragOver = (event) => {
    event.preventDefault();
  };
  // Manejo de arrastre para mobile
  const handleTouchStart = (event, item) => {
    setDraggedItem(item);
  };

  const handleTouchEnd = (event, category) => {
    if (draggedItem) {
      handleDrop(event, category);
      setDraggedItem(null);
    }
  };

  const isMobile = useMediaQuery((theme) => theme.breakpoints.down('sm'));

  return (
    <FormPostToDB
      formId={formId}
      exerciseNum={exerciseNum}
      objectAnswers={{
        answer: `Office: ${Object.values(officeObjects).join(', ')}, Classroom: ${Object.values(classroomObjects).join(', ')}`
      }}
      isScrollYNeeded={true}
    >
      <>
        <Typography sx={{ fontWeight: '400', fontSize: '14px', paddingBottom: '1rem' }}>
          Place each word under either 'Office objects' or 'Classroom objects'. Someone words may fit into both categories.
        </Typography>
        <Box sx={{ maxHeight: '55vh' }}>
          <TableContainer component={Paper} sx={{ marginBottom: '2rem', zIndex: 1300, width: isMobile ? '100%' : '50%', textAlign: '-webkit-center', mx: 'auto' }}>
            <Table>
              <TableHead>
                <TableRow>
                  <TableCell align="center" sx={{ backgroundColor: '#164772', color: 'white' }}>
                    Office objects
                  </TableCell>
                  <TableCell align="center" sx={{ backgroundColor: '#164772', color: 'white' }}>
                    Classroom objects
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                <TableRow>
                  <TableCell
                    onDrop={(event) => handleDrop(event, 'office')}
                    onDragOver={handleDragOver}
                    onTouchEnd={(event) => handleTouchEnd(event, 'office')}
                  >
                    {Object.values(officeObjects).map((object, index) => (
                      <Typography key={index}>{object}</Typography>
                    ))}
                  </TableCell>
                  <TableCell
                    onDrop={(event) => handleDrop(event, 'classroom')}
                    onDragOver={handleDragOver}
                    onTouchEnd={(event) => handleTouchEnd(event, 'classroom')}
                  >
                    {Object.values(classroomObjects).map((object, index) => (
                      <Typography key={index}>{object}</Typography>
                    ))}
                  </TableCell>
                </TableRow>
              </TableBody>
            </Table>
          </TableContainer>
          <Box>
            <Box sx={{ display: 'flex', flexDirection: 'row', gap: '1rem', flexWrap: 'wrap' }}>
              {availableItems.map((item) => (
                <Box
                  key={item.id}
                  draggable
                  onDragStart={(event) => handleDragStart(event, item)}
                  onTouchStart={(event) => handleTouchStart(event, item)}
                  sx={{
                    padding: '0.5rem',
                    backgroundColor: '#e0e0e0',
                    cursor: activeButtons[item.id] ? 'move' : 'not-allowed',
                    borderRadius: '5px',
                    textAlign: 'center',
                    opacity: activeButtons[item.id] ? 1 : 0.5
                  }}
                >
                  {item.name}
                </Box>
              ))}
            </Box>
          </Box>
        </Box>
      </>
    </FormPostToDB>
  );
}
