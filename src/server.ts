import app from "./app.js";

// puerto donde se aloja el servidor
const PORT = process.env.PORT

app.listen(PORT, () => {
    console.log(`Server corriendo en el puerto: ${PORT}`);
})