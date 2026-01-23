import { useState, useRef, useActionState } from 'react';
import { Box, Button, Paper, TextField, Toolbar, Typography, useEventCallback } from '@mui/material';
import useFormHand from './useFormHand';
import { useFormAction } from 'react-router';

export default function ChatCreateView() {
  const handler = useFormHand()
  const [state, formAction, isPending] = useActionState(handler.chatCreateAction, null);

  return (
    <form action={formAction}>
      <Typography variant='h5' gutterBottom>建立新對話室</Typography>

      <Paper sx={{ display: 'flex', flexDirection: 'column', gap: 2, p: 2 }}>

        <TextField label='systemPrompt' name='systemPrompt' defaultValue='default'
          required fullWidth multiline />

        <TextField label='userInput' name='userInput' defaultValue=''
          required fullWidth multiline />

        <Toolbar>
          <Box flexGrow={1} />
          <Button type="submit" variant="contained" loading={isPending}>Send</Button>
        </Toolbar>

      </Paper>

      <Box component="div" sx={{ whiteSpace: 'pre-wrap' }}>
        {JSON.stringify(state, null, 2)}
      </Box>

    </form>
  );
}
