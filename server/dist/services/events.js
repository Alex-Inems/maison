"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.MAISON_EVENTS = void 0;
exports.getEvent = getEvent;
const images_js_1 = require("../data/images.js");
exports.MAISON_EVENTS = [
    { id: "paris-fashion-week-2026", date: "Oct 15", title: "Paris Fashion Week Runway", loc: "Le Grand Palais, Paris", photo: images_js_1.IMAGES.eventParis },
    { id: "private-client-gala-2026", date: "Nov 02", title: "Private Client Gala", loc: "The Plaza, New York", photo: images_js_1.IMAGES.eventGala },
    { id: "holiday-preview-tokyo-2026", date: "Dec 10", title: "Holiday Collection Preview", loc: "Flagship Store, Tokyo", photo: images_js_1.IMAGES.eventTokyo },
];
function getEvent(eventId) {
    return exports.MAISON_EVENTS.find((e) => e.id === eventId);
}
