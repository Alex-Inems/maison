import { IMAGES } from "../data/images.js";

export interface MaisonEvent {
    id: string;
    date: string;
    title: string;
    loc: string;
    photo: string;
}

export const MAISON_EVENTS: MaisonEvent[] = [
    { id: "paris-fashion-week-2026", date: "Oct 15", title: "Paris Fashion Week Runway", loc: "Le Grand Palais, Paris", photo: IMAGES.eventParis },
    { id: "private-client-gala-2026", date: "Nov 02", title: "Private Client Gala", loc: "The Plaza, New York", photo: IMAGES.eventGala },
    { id: "holiday-preview-tokyo-2026", date: "Dec 10", title: "Holiday Collection Preview", loc: "Flagship Store, Tokyo", photo: IMAGES.eventTokyo },
];

export function getEvent(eventId: string): MaisonEvent | undefined {
    return MAISON_EVENTS.find((e) => e.id === eventId);
}
