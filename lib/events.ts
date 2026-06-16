/** Event types — data served by Express API */

export interface MaisonEvent {
    id: string;
    date: string;
    title: string;
    loc: string;
    photo: string;
}
