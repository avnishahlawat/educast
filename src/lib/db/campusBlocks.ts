// ============================================================================
// ABES ENGINEERING COLLEGE CAMPUS BLOCKS & ROOMS
// 1. Aryabhatta (AB) - Up to 3rd Floor (LG, Ground, 1st, 2nd, 3rd) - 6 rooms/floor + labs
// 2. Bhabha (BH) - 3 Floors - 6 rooms/floor (BH-101 to 106, 201 to 206, 301 to 306)
// 3. Ramanujan (RJ) - 4 Floors - 6 rooms/floor (RJ-101 to 406) + 2 labs
// 4. Kalpana Chawla (KC) - 5 Floors - 8 rooms/floor (101-108, 201-208... 501-508)
//    plus 4th floor labs (KC Lab 9, KC Lab 10) & 5th floor labs (Lab 20, Lab 22, Lab 23)
// ============================================================================

import { Building, Room } from "./types";

export const CAMPUS_BUILDINGS: Building[] = [
  {
    id: "b-kc",
    college_id: "abes-ghaziabad",
    name: "Kalpana Chawla Block",
    code: "KC",
    default_walk_from_hostel_min: 6,
  },
  {
    id: "b-ab",
    college_id: "abes-ghaziabad",
    name: "Aryabhatta Block",
    code: "AB",
    default_walk_from_hostel_min: 8,
  },
  {
    id: "b-bh",
    college_id: "abes-ghaziabad",
    name: "Bhabha Block",
    code: "BH",
    default_walk_from_hostel_min: 7,
  },
  {
    id: "b-rj",
    college_id: "abes-ghaziabad",
    name: "Ramanujan Block",
    code: "RJ",
    default_walk_from_hostel_min: 9,
  },
];

// Generate rooms for all 4 blocks according to college layout
export function generateCampusRooms(): Room[] {
  const rooms: Room[] = [];

  // 1. Kalpana Chawla (KC) Block (5 floors, 8 rooms per floor + labs)
  for (let floor = 1; floor <= 5; floor++) {
    for (let r = 1; r <= 8; r++) {
      const code = `KC-${floor}0${r}`;
      rooms.push({
        id: `room-kc-${floor}0${r}`,
        building_id: "b-kc",
        code,
        floor,
        capacity: 72,
      });
    }
  }
  // KC Specialized Labs
  rooms.push(
    { id: "room-kc-lab-9", building_id: "b-kc", code: "KC Lab 9", floor: 4, capacity: 45 },
    { id: "room-kc-lab-10", building_id: "b-kc", code: "KC Lab 10", floor: 4, capacity: 45 },
    { id: "room-kc-lab-20", building_id: "b-kc", code: "KC Lab 20", floor: 5, capacity: 45 },
    { id: "room-kc-lab-22", building_id: "b-kc", code: "KC Lab 22", floor: 5, capacity: 45 },
    { id: "room-kc-lab-23", building_id: "b-kc", code: "KC Lab 23", floor: 5, capacity: 45 }
  );

  // 2. Aryabhatta (AB) Block (LG + 3 floors, 6 rooms each)
  rooms.push({ id: "room-ab-lg-03", building_id: "b-ab", code: "AB-LG-03", floor: 0, capacity: 75 });
  for (let floor = 1; floor <= 3; floor++) {
    for (let r = 1; r <= 6; r++) {
      rooms.push({
        id: `room-ab-${floor}0${r}`,
        building_id: "b-ab",
        code: `AB-${floor}0${r}`,
        floor,
        capacity: 70,
      });
    }
  }

  // 3. Bhabha (BH) Block (3 floors, 6 rooms each)
  for (let floor = 1; floor <= 3; floor++) {
    for (let r = 1; r <= 6; r++) {
      rooms.push({
        id: `room-bh-${floor}0${r}`,
        building_id: "b-bh",
        code: `BH-${floor}0${r}`,
        floor,
        capacity: 70,
      });
    }
  }

  // 4. Ramanujan (RJ) Block (4 floors, 6 rooms each + 2 labs)
  for (let floor = 1; floor <= 4; floor++) {
    for (let r = 1; r <= 6; r++) {
      rooms.push({
        id: `room-rj-${floor}0${r}`,
        building_id: "b-rj",
        code: `RJ-${floor}0${r}`,
        floor,
        capacity: 70,
      });
    }
  }
  rooms.push(
    { id: "room-rj-lab-1", building_id: "b-rj", code: "RJ Computing Lab 1", floor: 2, capacity: 50 },
    { id: "room-rj-lab-2", building_id: "b-rj", code: "RJ Systems Lab 2", floor: 3, capacity: 50 }
  );

  return rooms;
}
