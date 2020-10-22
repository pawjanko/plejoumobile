import {Price} from "../../model/match/Price";
import {Coordinates} from "../../model/user/Coordinates";

export interface CreateMatchDto {
    hostId: string,
    locationName: string
    coordinates: Coordinates
    date: string
    startTime: string
    endTime: string
    price: Price
    freeSpots: number
    maxSpots: number
    wayOfConfirmation: string
    level: string
    description: string
}