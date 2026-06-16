export interface MaisonEvent {
    id: string;
    date: string;
    title: string;
    loc: string;
    photo: string;
}
export declare const MAISON_EVENTS: MaisonEvent[];
export declare function getEvent(eventId: string): MaisonEvent | undefined;
