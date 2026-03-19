import { Card, CardHeader, CardContent, CardActions, Typography } from '@mui/material';

function ProductCard() {
  return (
    <Card sx={{ maxWidth: 345, m: 2 }}>
      <CardHeader title="Cool Tech Gadget" subheader="Category: Electronics" />
      <CardContent>
        <Typography variant="body2" color="text.secondary">
          This gadget solves all your React naming collision problems!
        </Typography>
      </CardContent>
      <CardActions>
        <Button size="small">Share</Button>
        <Button size="small" variant="contained">Buy Now</Button>
      </CardActions>
    </Card>
  );
}