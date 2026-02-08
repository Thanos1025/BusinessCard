import React from 'react'
import { Card } from './components/Card/Card'
import './BussinessCard.css'
import { ThemeProvider } from './components/Theme/ThemeProvider'
export const BussinessCard = () => {
  const cards = [{id: 1,name: "hrllo", profession: "Developer", description: "Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been the industry's standard dummy text ever since the 1500s, when an unknown printer took a galley of type and scrambled it to make a type specimen book. ", skills: ["walking", "writing", "talking", "xcvhjhgvc"], imageURL: "hello.jpg"}]
  return (
    <>
      <ThemeProvider>
        <div className='box'>
          {cards.map((person)=><Card key={person.id} name={person.name} profession={person.profession} description={person.description} skills={person.skills} imageURL={person.imageURL}/>)}
        </div>
      </ThemeProvider>
    </>
  )
}
