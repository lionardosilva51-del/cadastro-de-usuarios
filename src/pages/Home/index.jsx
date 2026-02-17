import React from "react";
import trash from "../../assets/trash.svg";
import './style.css'
import api from "../../services/api";
import { useEffect, useState, useRef } from "react";


function Home() {
  const [users, setUsers] = useState([])
const inputName = useRef()
const inputAge = useRef()
const inputEmail = useRef()

  //const users = []

// function getUsers(){


  async function getUsers(){

  const usersFromApi  = await api.get('/usuario')

  setUsers(usersFromApi.data)
 
  }
//}

useEffect (() => {
  getUsers()

}, [])

  

  

  return (
    <div className="container">
      <form>
        <h1>Cadastro de Usuários</h1>

        <input  name="nome" type="text" placeholder="Nome"  ref={inputName}/>
        <input name="idade" type="number" placeholder="Idade" ref={inputAge} />
        <input name="email" type="email" placeholder="Email" ref={inputEmail} />

        <button type="button">Cadastrar</button>
      </form>

      {users.map((user) => (
        <div key={user.id} className="card">
          <div>
            <p>Nome: <span>{user.name}</span></p>
            <p>Idade:<span> {user.age}</span></p>
            <p>Email:<span> {user.email}</span></p>
          </div>

          <button>
            <img
              src={trash}
              alt="Excluir"
              style={{ width: "20px", height: "20px" }}
            />
          </button>
        </div>
      ))}
    </div>
  );
}

export default Home;

