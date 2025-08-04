import React,{useState} from 'react'
import Collections from '../components/Collections'
import Header from '../components/Header'
import Footer from '../components/Footer'
import Banner from '../components/Banner'
import WomanCollections from '../components/WomanCollection'
import { Gents,Ladies} from '../data'
const MainPage = () => {
  console.log(Gents);
  const [gentsFashion, setGentsFashion] = useState(Gents);
  const [womenFashion, setWomenFashion] = useState(Ladies);

    return (
    <div>
        <Header/>
        <Banner/>
        <Collections gentsFashion={gentsFashion}/>
        <WomanCollections womenFashion={womenFashion}/>       
        <Footer/>
    </div>
  )
}

export default MainPage