import Button from "@mui/material/Button";
import Container from "@mui/material/Container";
import Stack from "@mui/material/Stack";
import Typography from "@mui/material/Typography";
import DeleteIcon from "@mui/icons-material/Delete";
import SendIcon from "@mui/icons-material/Send";
import { UI_TEXT } from "../weather";

export default function ButtonTest() {
  return (
    <Container maxWidth="md" sx={{ py: 4 }}>
      <Typography variant="h2" component="h1" gutterBottom>
        {UI_TEXT.buttonTestTitle}
      </Typography>
      <Stack direction={{ xs: "column", sm: "row" }} spacing={2}>
        <Button variant="contained" color="error" startIcon={<DeleteIcon />}>
          {UI_TEXT.buttonDelete}
        </Button>
        <Button variant="contained" color="success" startIcon={<SendIcon />}>
          {UI_TEXT.buttonSubmit}
        </Button>
        <Button variant="outlined" disabled>
          {UI_TEXT.buttonDisabled}
        </Button>
      </Stack>
    </Container>
  );
}
