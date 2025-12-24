import { useState } from 'react'
import './App.css'

function App() {
const[team,setTeam]=useState([])
const[money,setMoney]=useState(100)
const zombi=
[
  {
    id: 1,
    name: 'Survivor',
    price: 12,
    strength: 6,
    agility: 4,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Felix',
  },
  {
    id: 2,
    name: 'Scavenger',
    price: 10,
    strength: 5,
    agility: 5,
    img: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Warrior',
  },
  {
    id: 3,
    name: 'Shadow',
    price: 18,
    strength: 7,
    agility: 8,
    img: 'https://api.dicebear.com/7.x/bottts/svg?seed=Shadow',
  },
  {
    id: 4,
    name: 'Tracker',
    price: 14,
    strength: 7,
    agility: 6,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Scooter',
  },
  {
    id: 5,
    name: 'Sharpshooter',
    price: 20,
    strength: 6,
    agility: 8,
    img: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Hunter',
  },
  {
    id: 6,
    name: 'Medic',
    price: 15,
    strength: 5,
    agility: 7,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Aiden',
  },
  {
    id: 7,
    name: 'Engineer',
    price: 16,
    strength: 6,
    agility: 5,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Engineering&accessories=eyepatch',
  },
  {
    id: 8,
    name: 'Brawler',
    price: 11,
    strength: 8,
    agility: 3,
    img: 'https://api.dicebear.com/7.x/pixel-art/svg?seed=Brawler&backgroundColor=b6e3f4',
  },
  {
    id: 9,
    name: 'Infiltrator',
    price: 17,
    strength: 5,
    agility: 9,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Ninja&clothesColor=262e33',
  },
  {
    id: 10,
    name: 'Leader',
    price: 22,
    strength: 7,
    agility: 6,
    img: 'https://api.dicebear.com/7.x/avataaars/svg?seed=Captain&facialHair=beardLight',
  },
]
const[zombieFighters,setZombieFighters]=useState(zombi)


const totalStrength = team.reduce((total, item) => {
  return total + item.strength
}, 0);

const totalAgility = team.reduce((total, item) => {
  return total + item.agility
}, 0);


function handleAddFighter(selectedZombieFighters){
  if(money<selectedZombieFighters.price){
      console.log("Not enough money")
      alert("Not enough money")
      return
  }

  setTeam([...team,selectedZombieFighters])
  setMoney(money-selectedZombieFighters.price)

  const filterZombi=zombieFighters.filter((oneZombieFighters)=>{
    return(
      oneZombieFighters.id!==selectedZombieFighters.id
    )})
  setZombieFighters(filterZombi) 
}

function handleRemoveFighter(fighter ){
    setMoney(money+fighter.price)

  const filterZombi=team.filter((oneZombieFighters)=>{
    return(
      oneZombieFighters.id!==fighter.id
    )})
  setZombieFighters([...zombieFighters,fighter]) 
  setTeam(filterZombi)

}

    return (
  <>
    <h1>Zombie Fighters</h1>
    <h2>Money: {money} </h2>

    <h2>Your Team</h2>
    {team.length === 0 ? <p>Pick some team members!</p>:
     (
      <ul>
        {team.map((member) => (
          <li key={member.id}>
            <img src={member.img} alt={member.name} />
            <p>{member.name}</p>
            <p>Price: {member.price}</p>
            <p>Strength: {member.strength}</p>
            <p>Agility: {member.agility}</p>
            <button onClick={() => handleRemoveFighter(member)}>
            Remove 
          </button>
          </li>
        ))}
      </ul>
    )}


    <h2>Available Fighters</h2>
    <ul>
      {zombieFighters.map((oneZombieFighters) => (
        <li key={oneZombieFighters.id} >
          <img src={oneZombieFighters.img} alt={oneZombieFighters.name} />
          <h3>{oneZombieFighters.name}</h3>
          <p>Price: {oneZombieFighters.price}</p>
          <p>Strength: {oneZombieFighters.strength}</p>
          <p>Agility: {oneZombieFighters.agility}</p>
          <button onClick={() => handleAddFighter(oneZombieFighters)}>
            Add 
          </button>
          
        </li>
      ))}
    </ul>
    <h3>Total Team Strength: {totalStrength}</h3>
    <h3>Total Team Agility: {totalAgility}</h3>

  </>
);

}

export default App
