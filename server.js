import express from "express"

const app = express();
const port= 3000

app.use(express.json());

app.get('/parouimpar/:id', (req, res) => {
    const numero = parseInt(req.params.id)

if(isNaN(numero)){
   return res.send(`Isso não é um numero valido!`);}

if(numero % 2 === 0){
    res.send(`seu numero ${numero} é par!`);

} else {
    res.send (`seu numero ${numero} é impar!`);
}})

app.listen(port, () => {
    console.log(`servidor rodando na porta ${port}`)
})