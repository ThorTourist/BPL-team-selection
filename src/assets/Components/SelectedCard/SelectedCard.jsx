import React from 'react';
import ImgSakib from "../../images/Sakib.png";
import imgCross from "../../images/Frame.png";
const SelectedCard = ({ player, RemovePlayer }) => {
    console.log(player);
    
    const handleRemove = () => {
        RemovePlayer(player);
    }

  return (
    <div className="max-w-[1200px] h-[50px] mx-auto m-8">
      <div className="flex justify-between items-center p-2 rounded-2xl bg-gray-300 ">
        <div className="flex items-center">
          <img className="w-12 h-10 rounded-2xl" src={player.image} alt="" />
          <div>
            <h1 className="font-bold text-xl">{player.name}</h1>
            <p>{player.role}</p>
          </div>
        </div>

        <img onClick={handleRemove} src={imgCross} alt="" />
      </div>
    </div>
  );
};

export default SelectedCard;