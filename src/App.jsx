import "./App.css";

import AvailablePlayers from "./assets/Components/AvilablePlayers/AvailablePlayers";
import SelectedPlayers from "./assets/Components/SelectedPlayers/SelectedPlayers";
import Navbar from "./assets/Components/Navbar/Navbar";
import { Suspense } from "react";
import HeroSection from "./assets/Components/HeroSection/HeroSection";
import { useState } from "react";
import Footer from "./assets/Components/Footer/Footer";

// const fetchPlayers = async () => {
//   const res = await fetch("/players.json");
//   // console.log(res);
//   return res.json();
// };

const fetchPlayers = async () => {
  const res = await fetch("/players.json")
  const resp = res.json(); 
  return resp; 
}
const playersPromise = fetchPlayers();

function App() {

  const [toggle, setToggle] = useState(false);
  
  const [AvailableBalance, setAvailableBalance] = useState(600000); 
  const [purchasedPlayers, setPurchasedPlayers] = useState([]); 

  const RemovePlayer = (p) => {
    const filteredData= purchasedPlayers.filter(plyr => plyr.name !== p.name)
    console.log(filteredData)
    setPurchasedPlayers(filteredData)

    setAvailableBalance(AvailableBalance + parseInt( p.price.split("$").join("")));
  }
  
  return (
    <>
      <Navbar AvailableBalance={AvailableBalance}></Navbar>

      <HeroSection></HeroSection>

      <div className="my-5 max-w-[1200px] mx-auto flex justify-between items-center">
        <h1 className="font-bold text-black text-sm md:text-xl">
          {toggle === true
            ? "Available Players"
            : `"Selected Player (${purchasedPlayers.length}/6)"`}
        </h1>
        <div>
          <button
            onClick={() => setToggle(true)}
            className={`"btn border-1 py-3 px-5 border-r-0 rounded-l-xl ${
              toggle === true ? "bg-amber-200" : ""
            } 0"`}
          >
            Available
          </button>
          <button
            onClick={() => setToggle(false)}
            className={`"btn py-3 border-1  px-5 border-l-0 rounded-r-xl  ${
              toggle === false ? "bg-amber-200" : ""
            }`}
          >
            Selected <span>({purchasedPlayers.length})</span>
          </button>
        </div>
      </div>

      {toggle === true ? (
        <Suspense
          fallback={<span className="loading loading-ring loading-xl"></span>}
        >
          <AvailablePlayers
            setPurchasedPlayers={setPurchasedPlayers}
            purchasedPlayers={purchasedPlayers}
            AvailableBalance={AvailableBalance}
            setAvailableBalance={setAvailableBalance}
            playerNewPorimise={playersPromise}
          ></AvailablePlayers>
        </Suspense>
      ) : (
        <SelectedPlayers
          RemovePlayer={RemovePlayer}
          purchasedPlayers={purchasedPlayers}
        ></SelectedPlayers>
      )}

      <Footer></Footer>
    </>
  );
}

export default App;
