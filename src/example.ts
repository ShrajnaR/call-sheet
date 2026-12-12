import type { CallSheet } from "./types";
import { newId } from "./id";

export function exampleSheet(): CallSheet {
  return {
    title: "Kayal Raathri",
    dayLabel: "Day 4 of 21",
    date: "2027-01-12",
    location: "Fort Kochi Beach",
    address: "Near the Chinese Fishing Nets, Fort Kochi, Kochi",
    generalCall: "05:30",
    hospital: "Harbour View Hospital, Mattancherry, 3 km",
    notes:
      "Breakfast at base camp from 6:00 AM. Parking at the old ferry yard. Beach shots, so wear comfortable shoes.",
    scenes: [
      {
        id: newId(),
        number: "21A",
        heading: "INT. TEA SHOP - DAY",
        description: "Sunny argues with the shopkeeper about the missing boat",
        time: "14:00",
      },
      {
        id: newId(),
        number: "9",
        heading: "EXT. BEACH ROAD - DAWN",
        description: "Devika cycles to the harbour as the boats return",
        time: "07:30",
      },
      {
        id: newId(),
        number: "15",
        heading: "EXT. FISHING NETS - DAY",
        description: "Appachan teaches Sunny to cast the net",
        time: "11:00",
      },
    ],
    cast: [
      {
        id: newId(),
        name: "Anjana Menon",
        character: "Devika",
        callTime: "06:00",
        note: "Makeup and wardrobe first",
      },
      {
        id: newId(),
        name: "Thomas Kurian",
        character: "Appachan",
        callTime: "09:00",
        note: "Silver wig fitting",
      },
      {
        id: newId(),
        name: "Rohan Varghese",
        character: "Sunny",
        callTime: "10:00",
        note: "",
      },
    ],
  };
}

