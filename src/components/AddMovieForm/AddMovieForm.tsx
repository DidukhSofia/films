// 'use client';

// import React, { useState } from 'react';
// import {
//   Button,
//   Dialog,
//   DialogTitle,
//   DialogContent,
//   DialogActions,
//   TextField,
//   Stack,
//   Chip,
//   Box,
// } from '@mui/material';
// import { addMovie } from '../../api/movies/addMovie'

// const AddMovieForm: React.FC = () => {
//   const [open, setOpen] = useState(false);

//   const [title, setTitle] = useState('');
//   const [year, setYear] = useState('');
//   const [format, setFormat] = useState('');
//   const [actorInput, setActorInput] = useState('');
//   const [actors, setActors] = useState<string[]>([]);

//   const [loading, setLoading] = useState(false);

//   const handleOpen = () => setOpen(true);
//   const handleClose = () => {
//     if (!loading) {
//       setOpen(false);
//       resetForm();
//     }
//   };

//   const resetForm = () => {
//     setTitle('');
//     setYear('');
//     setFormat('');
//     setActorInput('');
//     setActors([]);
//   };

//   const handleAddActor = () => {
//     const trimmed = actorInput.trim();
//     if (trimmed && !actors.includes(trimmed)) {
//       setActors([...actors, trimmed]);
//       setActorInput('');
//     }
//   };

//   const handleDeleteActor = (actorToDelete: string) => {
//     setActors(actors.filter((a) => a !== actorToDelete));
//   };

//   const handleSubmit = async () => {
//     if (!title || !year || !format || actors.length === 0) {
//       alert('Будь ласка, заповніть всі поля і додайте хоча б одного актора.');
//       return;
//     }
//     const yearNum = Number(year);
//     if (isNaN(yearNum) || yearNum < 1800 || yearNum > new Date().getFullYear() + 1) {
//       alert('Вкажіть коректний рік');
//       return;
//     }

//     setLoading(true);
//     try {
//       await addMovie({
//         title,
//         year: yearNum,
//         format,
//         actors,
//       });
//       alert('Фільм успішно додано!');
//       handleClose();
//     } catch (error: any) {
//       alert(`Помилка додавання фільму: ${error.message || error}`);
//     } finally {
//       setLoading(false);
//     }
//   };

//   return (
//     <>
//       <Button variant="contained" onClick={handleOpen}>
//         Додати фільм
//       </Button>

//       <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
//         <DialogTitle>Додати новий фільм</DialogTitle>
//         <DialogContent>
//           <Stack spacing={2} mt={1}>
//             <TextField
//               label="Назва"
//               value={title}
//               onChange={(e) => setTitle(e.target.value)}
//               fullWidth
//             />
//             <TextField
//               label="Рік"
//               value={year}
//               onChange={(e) => setYear(e.target.value)}
//               type="number"
//               fullWidth
//             />
//             <TextField
//               label="Формат"
//               value={format}
//               onChange={(e) => setFormat(e.target.value)}
//               fullWidth
//             />

//             <Box>
//               <TextField
//                 label="Додати актора"
//                 value={actorInput}
//                 onChange={(e) => setActorInput(e.target.value)}
//                 onKeyDown={(e) => {
//                   if (e.key === 'Enter') {
//                     e.preventDefault();
//                     handleAddActor();
//                   }
//                 }}
//                 fullWidth
//               />
//               <Box mt={1} sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
//                 {actors.map((actor) => (
//                   <Chip
//                     key={actor}
//                     label={actor}
//                     onDelete={() => handleDeleteActor(actor)}
//                   />
//                 ))}
//               </Box>
//             </Box>
//           </Stack>
//         </DialogContent>
//         <DialogActions>
//           <Button onClick={handleClose} disabled={loading}>
//             Відмінити
//           </Button>
//           <Button
//             variant="contained"
//             onClick={handleSubmit}
//             disabled={loading}
//           >
//             {loading ? 'Додаємо...' : 'Додати'}
//           </Button>
//         </DialogActions>
//       </Dialog>
//     </>
//   );
// };

// export default AddMovieForm;

import React, { useState } from 'react';
import {
    Button,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Stack,
    Chip,
    Box,
    MenuItem,
    Typography
} from '@mui/material';
import { addMovie } from '../../api/movies/addMovie';

interface AddMovieFormProps {
    onMovieAdded: () => void;
}

const AddMovieForm: React.FC<AddMovieFormProps> = ({ onMovieAdded }) => {
    const [open, setOpen] = useState(false);
    const [title, setTitle] = useState('');
    const [year, setYear] = useState('');
    const [format, setFormat] = useState('');
    const [actorInput, setActorInput] = useState('');
    const [actors, setActors] = useState<string[]>([]);
    const [loading, setLoading] = useState(false);
    const [errorMessage, setErrorMessage] = useState('');

    const handleOpen = () => setOpen(true);
    const handleClose = () => {
        if (!loading) {
            setOpen(false);
            resetForm();
        }
    };

    const resetForm = () => {
        setTitle('');
        setYear('');
        setFormat('');
        setActorInput('');
        setActors([]);
        setErrorMessage('');
    };

    const handleAddActor = () => {
        const trimmed = actorInput.trim();
        if (trimmed && !actors.includes(trimmed)) {
            setActors([...actors, trimmed]);
            setActorInput('');
        }
    };

    const handleDeleteActor = (actorToDelete: string) => {
        setActors(actors.filter((a) => a !== actorToDelete));
    };

    const handleSubmit = async () => {
        setErrorMessage('');

        if (!title || !year || !format || actors.length === 0) {
            setErrorMessage('Будь ласка, заповніть всі поля і додайте хоча б одного актора.');
            return;
        }

        const yearNum = Number(year);
        if (isNaN(yearNum) || yearNum < 1800 || yearNum > 2021) {
            setErrorMessage('Вкажіть коректний рік (від 1800 до 2021).');
            return;
        }

        setLoading(true);
        try {
            await addMovie({
                title,
                year: yearNum,
                format,
                actors,
            });
            handleClose();
            onMovieAdded();
        } catch (error: any) {
            setErrorMessage(error.message || 'Помилка додавання фільму');
        } finally {
            setLoading(false);
        }
    };

    return (
        <>
            <Button variant="contained" onClick={handleOpen} style={{ marginTop: 20 }}>
                Додати фільм
            </Button>

            <Dialog open={open} onClose={handleClose} fullWidth maxWidth="sm">
                <DialogTitle>Додати новий фільм</DialogTitle>
                <DialogContent>
                    <Stack spacing={2} mt={1}>
                        <TextField
                            label="Назва"
                            value={title}
                            onChange={(e) => setTitle(e.target.value)}
                            fullWidth
                        />
                        <TextField
                            label="Рік"
                            value={year}
                            onChange={(e) => setYear(e.target.value)}
                            type="number"
                            fullWidth
                            inputProps={{ min: 1800, max: 2021 }}
                        />
                        <TextField
                            select
                            label="Формат"
                            value={format}
                            onChange={(e) => setFormat(e.target.value)}
                            fullWidth
                            margin="normal"
                            required
                        >
                            <MenuItem value="VHS">VHS</MenuItem>
                            <MenuItem value="DVD">DVD</MenuItem>
                            <MenuItem value="Blu-Ray">Blu-Ray</MenuItem>
                        </TextField>

                        <Box>
                            <TextField
                                label="Додати актора"
                                value={actorInput}
                                onChange={(e) => setActorInput(e.target.value)}
                                onKeyDown={(e) => {
                                    if (e.key === 'Enter') {
                                        e.preventDefault();
                                        handleAddActor();
                                    }
                                }}
                                fullWidth
                            />
                            <Box mt={1} sx={{ display: 'flex', gap: 1, flexWrap: 'wrap' }}>
                                {actors.map((actor) => (
                                    <Chip
                                        key={actor}
                                        label={actor}
                                        onDelete={() => handleDeleteActor(actor)}
                                    />
                                ))}
                            </Box>
                        </Box>

                        {errorMessage && (
                            <Typography color="error" variant="body2">
                                {errorMessage}
                            </Typography>
                        )}
                    </Stack>
                </DialogContent>
                <DialogActions>
                    <Button onClick={handleClose} disabled={loading}>
                        Відмінити
                    </Button>
                    <Button variant="contained" onClick={handleSubmit} disabled={loading}>
                        {loading ? 'Додаємо...' : 'Додати'}
                    </Button>
                </DialogActions>
            </Dialog>
        </>
    );
};

export default AddMovieForm;


