import React from "react";


import SelectedCard from "../SelectedCard/SelectedCard";

const SelectedPlayers = ({ purchasedPlayers, RemovePlayer }) => {
  

  return purchasedPlayers.map((player) => (
    <SelectedCard RemovePlayer={RemovePlayer} player={player}></SelectedCard>
  ));
};

export default SelectedPlayers;
