import React, { useEffect } from 'react';
import { Box } from '@mui/material';
import { styled } from '@mui/material/styles';

const PlayerWrapper = styled(Box)(({ theme }) => ({
  width: '100%',
  maxWidth: '1200px',
  margin: '0 auto',
  height: '75vh',
  position: 'relative',
  backgroundColor: '#0c111b',
  borderRadius: '12px',
  overflow: 'hidden',
  boxShadow: '0 20px 40px rgba(0,0,0,0.4)',
  '& iframe': {
    width: '100%',
    height: '100%',
    border: 'none'
  },
  '&::after': {
    content: '""',
    position: 'absolute',
    bottom: 0,
    left: 0,
    right: 0,
    height: '100px',
    background: 'linear-gradient(0deg, #0c111b 0%, transparent 100%)',
    pointerEvents: 'none'
  }
}));

const StreamPlayer = () => {
  useEffect(() => {
    fetch('https://raw.githubusercontent.com/allrounder745/Willow-Jaon/refs/heads/main/data.json')
      .then(res => res.json())
      .then(data => {
        const dashUrl = data.source.url;
        const keyInfo = data.drm.clearkey.keys[0];

        window.jwplayer("jwplayerDiv").setup({
          file: dashUrl,
          autostart: true,
          width: "100%",
          height: "100%",
          stretching: "uniform",
          type: "dash",
          drm: {
            clearkey: {
              keyId: keyInfo.keyId,
              key: keyInfo.key
            }
          }
        });
      })
      .catch(err => console.error("Failed to load video config:", err));
  }, []);

  return (
    <PlayerWrapper>
      <Box id="jwplayerDiv" sx={{ width: '100%', height: '100%' }} />
    </PlayerWrapper>
  );
};

export default StreamPlayer;
