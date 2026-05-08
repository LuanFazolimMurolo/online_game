import { useEffect, useRef, useState } from "react"
import api from "./services/api"
import "./style.css"
import { io } from "socket.io-client"
const socket = io(import.meta.env.VITE_API_URL)

function App() {
  
  const [EscolherTime,setEscolherTime] = useState(true)

  const player_height = useState(null)
  const obj_azul = useRef(null)
  const obj_verm = useRef(null)


  const [Players_viwer,setPlayers_viwer] = useState({
    "Yazul": null, 
    "Yverm": null
  })
  const player = useRef({
    "MyTime": null,
    "Keys":{"w":false,"s":false},
    "MyPosition": null
  })


  function Times(){
      return(
        <div className="Times">
          <button id="verm" onClick={() => {setEscolherTime(false), player.current.MyTime= "verm"}}>Vermelho</button>
          <button id="azul" onClick={() => {setEscolherTime(false), player.current.MyTime= "azul"}}>Azul</button>
        </div>
    )
  }   
  useEffect(() => {
      console.log(player.current)

    if (!player.current.MyTime){return}

    const handleKeyDown = (e) => {
      if (e.key === "w" || e.key === "s") {
        player.current.Keys[e.key] = true
        console.log(player.current.Keys)

      }
    }

    const handleKeyUp = (e) => {

      if (e.key === "w" || e.key === "s") {
        player.current.Keys[e.key] = false
      }

    }

    window.addEventListener("keydown", handleKeyDown)
    window.addEventListener("keyup", handleKeyUp)

    return () => {
      window.removeEventListener("keydown", handleKeyDown)
      window.removeEventListener("keyup", handleKeyUp)

    }

  }, [player.current.MyTime])


  function PegarY(mytime){

      if (!mytime) {return}
      const myObj =
        mytime === "verm"
        ? obj_verm.current
        : obj_azul.current

      const myRect = myObj.getBoundingClientRect()
      
      player_height.current = myRect.height
      player.current.MyPosition = myRect.y
      //console.log(Yverm)

  }


  function Atualizar_tela(data){
   setPlayers_viwer({
      Yazul: data.azul.Position,
      Yverm: data.verm.Position
    })

  }

  useEffect(() => {
    
    const interval = setInterval(() => {

      PegarY(player.current.MyTime)

      socket.emit("updatePlayer", {
        player: player.current,
        screenHeight: window.innerHeight,
        height: player_height.current
      })

    }, 16)
    

   
    return () => clearInterval(interval)

  }, [player.current.MyTime])


  useEffect(() => {

    socket.on("playerUpdated", (data) => {

      Atualizar_tela(data)

    })

    return () => {
      socket.off("playerUpdated")
    }

  }, [])
  
  useEffect(() => {

  console.log(Players_viwer)

  }, [Players_viwer])

  useEffect(() => {

    

  }, [Players_viwer])
  return (
    <div className="campo">



      {EscolherTime && <Times />}

      <div
        className="Parede"
        id="obj_verm"
        ref={obj_verm}
        style={{
        transform: `translateY(${Players_viwer.Yverm}px)`
      }}
      />

      <div
        className="Parede"
        id="obj_azul"
        ref={obj_azul}
         style={{
        transform: `translateY(${Players_viwer.Yazul}px)`
      }}

      />

    </div>
  )
}

export default App