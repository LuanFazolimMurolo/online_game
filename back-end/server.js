import express from "express"
import cors from "cors"
import http from "http"
import { Server } from "socket.io"
const app = express()
const server = http.createServer(app)
app.use(cors())
app.use(express.json())

const io = new Server(server, {
  cors: {
    origin: "*"
  }
})
// 🔥 estado dos players (sempre inicializado)
let players = {
  "azul":{
    "Position":0,
    "Keys":{"w":null, "s":null},
    "use":false
  },
  "verm":{
    "Position":0,
    "Keys":{"w":null, "s":null},
    "use":false

  }
}

const speed_players = 20 


function Position_Player_calc(Time, Keys,Tamanho_tela,Tamanho_player){

  let position = players[Time].Position
  let newposition = 0
  if (!Keys.w && !Keys.s){newposition = position}
  if (Keys.w){
    newposition =  position - speed_players
  }

  if (Keys.s){
    newposition = position + speed_players
  }

  console.log(newposition,Tamanho_player/2,Tamanho_tela/2)
  console.log(newposition - Tamanho_player/2 )
  return (newposition + Tamanho_player <= Tamanho_tela/2 && newposition >= -Tamanho_tela/2)
    ? newposition
    : position}
io.on("connection", (socket) => {

  console.log("Player conectado:", socket.id)

  socket.on("updatePlayer", (data) => {

    const player = data.player
    const screenHeight = data.screenHeight  
    const height = data.height  


    const Keys = player.Keys  
    const Time = player.MyTime
    const Position = player.MyPosition

    const Tamanho_tela = screenHeight
    const Tamanho_player = height


    if (!players[Time]) {
      console.log("Time inválido:", Time)
      return
    }
    players[Time]["Keys"] = Keys
    players[Time]["Position"] = Position_Player_calc(Time,Keys,Tamanho_tela,Tamanho_player)

    
    
    console.log(players[Time])  


    io.emit("playerUpdated", players)

    if (!Keys["w"] && !Keys["s"]){return}
    
    
    

  })

  socket.on("disconnect", () => {
    console.log("Player saiu")
  })

})

app.get("/", (req, res) => {
  res.send("Servidor online")
})

server.listen(3000, "0.0.0.0", () => {
  console.log("Servidor rodando")
})