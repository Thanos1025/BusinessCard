import {useContext} from 'react'
import { ThemeContext } from '../Theme/ThemeProvider';
import './Card.css'

export const Card = (props) => {
  const {theme , toggleTheme} = useContext(ThemeContext);
  const {name, profession, description, skills, imageURL} = props;
  return (
    <div className="card">
      <button className='theme-toggle-button' onClick={toggleTheme}>{theme=="light"?<i className="fa-regular fa-moon"></i>:<i className="fa-regular fa-sun"></i>}</button>
        <div className='image-border'><div className='image'><img src={imageURL}></img></div></div>
        <h1 className='name'>{name}</h1>
        <h2 className='profession'>{profession}</h2>
        <p className='desciption'>{description}</p>

        <ul className="skills">
          {skills.map((skill)=><li key={skill}>{skill}</li>)}
        </ul>
        <ul className='socila-media'>
          <li key="instagram"><i className="fa-brands fa-instagram"></i></li>
          <li key="facebook"><i className="fa-brands fa-facebook"></i></li>
          <li key="twitter"><i className="fa-brands fa-twitter"></i></li>
          <li key="linkedin"><i className="fa-brands fa-linkedin"></i></li>
        </ul>
    </div>
  )
}
