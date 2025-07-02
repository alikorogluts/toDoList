import { useState, useEffect } from 'react';
import {
    TextField,
    Button,
    List,
    ListItem,
    ListItemText,
    Checkbox,
    IconButton,
    Paper,
    Typography,
    Collapse,
    Grow,
    Box,
    LinearProgress,
    colors
} from '@mui/material';
import DeleteIcon from '@mui/icons-material/Delete';
import EditIcon from '@mui/icons-material/Edit';
import Confetti from 'react-confetti';

type Todo = {
    id: number;
    text: string;
    done: boolean;
};

export default function TodoApp() {
    const [todos, setTodos] = useState<Todo[]>([]);
    const [input, setInput] = useState('');
    const [removingId, setRemovingId] = useState<number | null>(null);
    const [editingId, setEditingId] = useState<number | null>(null);
    const [editText, setEditText] = useState('');
    const [searchQuery, setSearchQuery] = useState('');

    const handleDelete = (id: number) => {
        setRemovingId(id);
        setTimeout(() => {
            setTodos(prev => prev.filter(todo => todo.id !== id));
            setRemovingId(null);
        }, 300);
    };

    const handleEdit = (todo: Todo) => {
        setEditingId(todo.id);
        setEditText(todo.text);
    };

    const handleSave = () => {
        setTodos(prev =>
            prev.map(todo =>
                todo.id === editingId ? { ...todo, text: editText } : todo
            )
        );
        setEditingId(null);
        setEditText('');
    };

    const handleCancelEdit = () => {
        setEditingId(null);
        setEditText('');
    };

    useEffect(() => {
        const saved = localStorage.getItem('todos');
        if (saved) {
            setTodos(JSON.parse(saved));
        }
    }, []);

    useEffect(() => {
        localStorage.setItem('todos', JSON.stringify(todos));
    }, [todos]);

    const handleAdd = () => {
        if (input.trim() === '') return;
        setTodos([...todos, { id: Date.now(), text: input, done: false }]);
        setInput('');
    };

    const handleToggle = (id: number) => {
        setTodos(todos.map(todo =>
            todo.id === id ? { ...todo, done: !todo.done } : todo
        ));
    };

    const doneTasks = todos.filter(todo =>
        todo.done && todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const notDoneTasks = todos.filter(todo =>
        !todo.done && todo.text.toLowerCase().includes(searchQuery.toLowerCase())
    );

    const totalCount = todos.length;
    const completedCount = todos.filter(todo => todo.done).length;
    const completionRate = totalCount === 0 ? 0 : (completedCount / totalCount) * 100;

    return (
        <>
            {completionRate === 100 && (
                <Confetti
                    width={window.innerWidth}
                    height={window.innerHeight}
                    recycle={false}
                    numberOfPieces={300}
                />
            )}

            <Paper elevation={3} sx={{ padding: 3, maxWidth: '600px', margin: 'auto' }}>
                <Typography variant="h4" gutterBottom align="center">
                    📝 Görevlerim
                </Typography>
                <Box sx={{ mt: 2 }}>
                    <Typography variant="subtitle1" align="center">
                        Tamamlanan: {completedCount} / {totalCount} ({Math.round(completionRate)}%)
                    </Typography>
                    <Box sx={{ mt: 1 }}>
                        <LinearProgress
                            variant="determinate"
                            value={completionRate}
                            color={completionRate === 100 ? 'success' : 'secondary'}
                            sx={{ height: 10, borderRadius: 5 }}
                        />
                    </Box>
                </Box>

                <TextField
                    fullWidth
                    variant="outlined"
                    label="Ara..."
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    sx={{ mt: 2 }}
                />

                <TextField
                    fullWidth
                    variant="outlined"
                    label="Yeni görev..."
                    value={input}
                    onChange={(e) => setInput(e.target.value)}
                    onKeyDown={(e) => e.key === 'Enter' && handleAdd()}
                    sx={{ mt: 2 }}
                />

                <Button
                    variant="contained"
                    fullWidth
                    sx={{ mt: 2 }}
                    onClick={handleAdd}
                    color="secondary"
                >
                    Ekle
                </Button>

                {/* 🔲 Yapılacaklar */}
                {notDoneTasks.length > 0 && (
                    <>
                        <Typography variant="h6" sx={{ mt: 3 }}>
                            🔲 Yapılacaklar
                        </Typography>
                        <List>
                            {notDoneTasks.map((todo) => (
                                <Grow key={todo.id} in={removingId !== todo.id} timeout={300}>
                                    <Collapse in={removingId !== todo.id} timeout={300} unmountOnExit>
                                        <ListItem
                                            secondaryAction={
                                                editingId !== todo.id && (
                                                    <Box sx={{ display: 'flex', gap: 1 }}>
                                                        <IconButton onClick={() => handleEdit(todo)}>
                                                            <EditIcon />
                                                        </IconButton>
                                                        <IconButton onClick={() => handleDelete(todo.id)}>
                                                            <DeleteIcon />
                                                        </IconButton>
                                                    </Box>
                                                )
                                            }
                                        >
                                            <Checkbox
                                                checked={todo.done}
                                                onChange={() => handleToggle(todo.id)}
                                            />
                                            {editingId === todo.id ? (
                                                <>
                                                    <TextField
                                                        value={editText}
                                                        onChange={(e) => setEditText(e.target.value)}
                                                        onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                                                        fullWidth
                                                        size="small"
                                                        sx={{ mr: 1 }}
                                                    />
                                                    <Button onClick={handleSave} size="small" variant="contained">
                                                        Kaydet
                                                    </Button>
                                                    <Button onClick={handleCancelEdit} size="small" sx={{ ml: 1 }}>
                                                        İptal
                                                    </Button>
                                                </>
                                            ) : (
                                                <ListItemText primary={todo.text} />
                                            )}
                                        </ListItem>
                                    </Collapse>
                                </Grow>
                            ))}
                        </List>
                    </>
                )}

                {/* ✅ Yapılmışlar */}
                {doneTasks.length > 0 && (
                    <>
                        <Typography variant="h6" sx={{ mt: 3 }}>
                            ✅ Yapılmışlar
                        </Typography>
                        <List>
                            {doneTasks.map((todo) => (
                                <Collapse key={todo.id} in={removingId !== todo.id} timeout={300} unmountOnExit>
                                    <ListItem
                                        secondaryAction={
                                            editingId !== todo.id && (
                                                <Box sx={{ display: 'flex', gap: 1 }}>
                                                    <IconButton onClick={() => handleEdit(todo)}>
                                                        <EditIcon />
                                                    </IconButton>
                                                    <IconButton onClick={() => handleDelete(todo.id)}>
                                                        <DeleteIcon />
                                                    </IconButton>
                                                </Box>
                                            )
                                        }
                                    >
                                        <Checkbox
                                            checked={todo.done}
                                            onChange={() => handleToggle(todo.id)


                                            }
                                            color='success'
                                        />
                                        {editingId === todo.id ? (
                                            <>
                                                <TextField
                                                    value={editText}
                                                    onChange={(e) => setEditText(e.target.value)}
                                                    onKeyDown={(e) => e.key === 'Enter' && handleSave()}
                                                    fullWidth
                                                    size="small"
                                                    sx={{ mr: 1 }}
                                                />
                                                <Button onClick={handleSave} size="small" variant="contained">
                                                    Kaydet
                                                </Button>
                                                <Button onClick={handleCancelEdit} size="small" sx={{ ml: 1 }}>
                                                    İptal
                                                </Button>
                                            </>
                                        ) : (
                                            <ListItemText
                                                primary={todo.text}
                                                sx={{
                                                    color: 'gray',
                                                    textDecoration: 'line-through',


                                                }}
                                            />
                                        )}
                                    </ListItem>
                                </Collapse>
                            ))}
                        </List>
                    </>
                )}
            </Paper>
        </>
    );
}
