import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";

// Module 1 exercise: basic MUI buttons with colors, icons, and disabled state.
export default function ButtonTest() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        Module 1: MUI Button Practice
      </Typography>

      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
          Delete
        </Button>

        <Button variant="contained" color="success" startIcon={<SendIcon />}>
          Submit
        </Button>

        <Button variant="outlined" disabled>
          Disabled
        </Button>
      </Stack>
    </Container>
  );
}
