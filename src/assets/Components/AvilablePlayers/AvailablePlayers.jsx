import React from "react";
import { use } from "react";



import PlayerCard from "../PlayerCard/PlayerCard";


const AvailablePlayers = ({
  playerNewPorimise,
  setAvailableBalance,
  AvailableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  // console.log(playerPromise)

  const playerData = use(playerNewPorimise);
  

  return (
    <div className="max-w-[1200px] mx-auto grid grid-cols-1 md:grid-cols-3 ">
      {playerData.map((player) => (
        <PlayerCard
          setPurchasedPlayers={setPurchasedPlayers}
          purchasedPlayers={purchasedPlayers}
          AvailableBalance={AvailableBalance}
          setAvailableBalance={setAvailableBalance}
          player={player}
        ></PlayerCard>
      ))}
    </div>
  );
};

export default AvailablePlayers;
