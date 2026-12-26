// The street-address profile for 112 Arabian Dr. Other results named
// "Relief Plus" share the phone number but show different hours.
const clinicPlaceId = "ChIJM60gEg2aJIYRrCeUZJLzscI";
const destination = encodeURIComponent("112 Arabian Dr., Lafayette, LA 70507");

export const directions = `https://www.google.com/maps/dir/?api=1&destination=${destination}&destination_place_id=${clinicPlaceId}`;
export const clinicMap = `https://www.google.com/maps/search/?api=1&query=${destination}&query_place_id=${clinicPlaceId}`;
