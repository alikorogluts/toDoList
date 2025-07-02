import { useState, useRef, useEffect } from 'react';
import {
    Box, Typography, IconButton, Slider, Stack, Paper, useMediaQuery, Fab, Fade, Grow
} from '@mui/material';
import PlayArrow from '@mui/icons-material/PlayArrowRounded';
import Pause from '@mui/icons-material/PauseRounded';
import FastForward from '@mui/icons-material/FastForwardRounded';
import FastRewind from '@mui/icons-material/FastRewindRounded';
import VolumeUp from '@mui/icons-material/VolumeUpRounded';
import VolumeDown from '@mui/icons-material/VolumeDownRounded';
import MusicNoteIcon from '@mui/icons-material/MusicNote';

const tracks = [
    {
        title: "Köprüaltı (Demo Track)",
        artist: "Duman (Demo)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-1.mp3",
        cover: "https://s.mxmcdn.net/images-storage/albums/5/8/6/4/2/5/11524685_800_800.jpg"
    },
    {
        title: "İçimde Aşk Var (Demo Track)",
        artist: "Duman (Demo)",
        url: "https://www.soundhelix.com/examples/mp3/SoundHelix-Song-2.mp3",
        cover: "https://i1.sndcdn.com/artworks-DVMzmEA428r3-0-t1080x1080.jpg"
    }
];

export default function MusicCardPlayer() {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [trackIndex, setTrackIndex] = useState(0);
    const [playing, setPlaying] = useState(false);
    const [volume, setVolume] = useState(0.7);
    const [open, setOpen] = useState(false);

    const currentTrack = tracks[trackIndex];

    const isMobile = useMediaQuery('(max-width:600px)');

    const togglePlay = () => {
        const audio = audioRef.current;
        if (!audio) return;
        playing ? audio.pause() : audio.play();
        setPlaying(!playing);
    };

    const handleNext = () => {
        setTrackIndex((prev) => (prev + 1) % tracks.length);
        setPlaying(true);
    };

    const handlePrev = () => {
        setTrackIndex((prev) => (prev - 1 + tracks.length) % tracks.length);
        setPlaying(true);
    };

    const handleVolume = (_: Event, value: number | number[]) => {
        const v = typeof value === 'number' ? value : value[0];
        setVolume(v / 100);
        if (audioRef.current) {
            audioRef.current.volume = v / 100;
        }
    };

    useEffect(() => {
        const audio = audioRef.current;
        if (audio && playing) {
            audio.play();
        }
    }, [trackIndex]);

    return (
        <>
            {/* Müzik paneli */}
            <Fade in={!isMobile || open}>
                <Grow in={!isMobile || open} style={{ transformOrigin: 'bottom right' }}>
                    <Paper
                        elevation={4}
                        sx={{
                            width: { xs: '90%', sm: 340 },
                            borderRadius: 3,
                            p: 2,
                            backdropFilter: 'blur(20px)',
                            position: 'fixed',
                            bottom: 90,
                            right: 24,
                            zIndex: 999
                        }}
                    >
                        <Box display="flex" alignItems="center" gap={2}>
                            <Box sx={{
                                width: 80, height: 80, overflow: 'hidden',
                                borderRadius: 2, bgcolor: '#eee'
                            }}>
                                <img src={currentTrack.cover} alt={currentTrack.title} width="100%" />
                            </Box>
                            <Box>
                                <Typography variant="subtitle1">{currentTrack.title}</Typography>
                                <Typography variant="caption" color="text.secondary">
                                    {currentTrack.artist}
                                </Typography>
                            </Box>
                        </Box>

                        <Stack direction="row" spacing={1} mt={2} justifyContent="center" alignItems="center">
                            <IconButton onClick={handlePrev}><FastRewind /></IconButton>
                            <IconButton onClick={togglePlay}>
                                {playing ? <Pause fontSize="large" /> : <PlayArrow fontSize="large" />}
                            </IconButton>
                            <IconButton onClick={handleNext}><FastForward /></IconButton>
                        </Stack>

                        <Stack direction="row" spacing={2} alignItems="center" px={1} mt={1}>
                            <VolumeDown />
                            <Slider value={volume * 100} onChange={handleVolume} color='secondary' />
                            <VolumeUp />
                        </Stack>

                        <audio
                            ref={audioRef}
                            src={currentTrack.url}
                            preload="auto"
                            onEnded={handleNext}
                        />
                    </Paper>
                </Grow>
            </Fade>

            {/* mobilde aç/kapat butonu */}
            {isMobile && (
                <Fab
                    color="secondary"
                    sx={{
                        position: 'fixed',
                        bottom: 24,
                        right: 24,
                        zIndex: 999
                    }}
                    onClick={() => setOpen(!open)}
                >
                    <MusicNoteIcon />
                </Fab>
            )}
        </>
    );
}
