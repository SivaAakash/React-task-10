import { TextField, Button, Stack, Typography } from '@mui/material';

function LoginForm() {
  return (
    <Stack spacing={2} sx={{ width: 300, margin: 'auto', mt: 4 }}>
      <Typography variant="h5">Login</Typography>
      <TextField label="Email" variant="outlined" fullWidth />
      <TextField label="Password" type="password" variant="outlined" fullWidth />
      <Button variant="contained" color="primary">Submit</Button>
    </Stack>
  );
}