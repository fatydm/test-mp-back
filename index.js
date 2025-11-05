import express from "express"; 
import usersRouter from './routes/users.js';


const app = express();
const PORT = 3000;


app.use(express.json());
app.use('/user', usersRouter);



app.listen(PORT, () => {
  console.log(`Serveur démarré sur http://localhost:${PORT}`);
});
