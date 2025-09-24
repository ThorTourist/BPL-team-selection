import React, { useState } from 'react';
import userImg from "../../images/user.png"

import flagImg from "../../images/flag.png"
import SakibImg from "../../images/Sakib.png";

const PlayerCard = ({
  player,
  setAvailableBalance,
  AvailableBalance,
  purchasedPlayers,
  setPurchasedPlayers,
}) => {
  // console.log(player)

  const [isSelected, setIsSelected] = useState(false);

  const handleSelected = (playerData) => {
    const price = parseInt(playerData.price.split("$").join(""));

    if (AvailableBalance < price) {
      alert("You have less coins to buy this player");
      return;
    } else {
      setAvailableBalance(AvailableBalance - player.price.split("$").join(""));
      setIsSelected(true);
      }
      
      setPurchasedPlayers([...purchasedPlayers,playerData])
  };

  return (
    <div className="card bg-base-100  shadow-sm p-4">
      <figure>
        <img
          src={player.image}
          alt="Shakib"
          className="w-full h-[300px] object-cover md:w-[400px] md:"
        />
      </figure>
      <div className="mt-4">
        <div className="flex">
          <img src={userImg} alt="" />
          <h2 className="card-title ml-2">{player.name}</h2>
        </div>
        <div className="flex justify-between mt-4 border-b-1 border-gray-400 pb-2">
          <div className="flex items-center ">
            <img className="w-[20px] h-[20px]" src={flagImg} alt="" />
            <span className="ml-2">{player.country}</span>
          </div>

          <button className="">{player.role}</button>
        </div>

        <div className="flex justify-between font-bold">
          <span>Rating</span>
          <span>{player.rating}</span>
        </div>
        <div className="flex justify-between mt-4">
          <span className="font-bold">{player.bating_style}</span>
          <span>{player.bowling_style}</span>
        </div>

        <div className="card-actions mt-4 flex justify-between items-center">
          <p className="font-bold">Price: {player.price}</p>
          <button
            className="btn"
            disabled={isSelected}
            onClick={() => {
              handleSelected(player);
            }}
          >
            {isSelected === true ? "Selected" : "Choose player"}
          </button>
        </div>
      </div>
    </div>
  );
};

export default PlayerCard;