// cast.js — one signature item per recurring character.
export const YOU = { top: 'tshirt', color: '#3a6ea5', head: 'none' };                                   // the viewer (blue tee)
export const GENT = { top: 'suit', color: '#2a2230', head: 'none' };                                     // generic top-hat gentleman (hat + moustache drawn in sets/mem.js); no brand art
export const RESEARCHER = { top: 'labcoat', color: '#ebe7f0', head: 'bun', face: 'glasses' };           // generic memory researcher (not a likeness)
export const WITNESS_A = { top: 'hoodie', color: '#2a9d8f', head: 'none' };                              // witness who hears "hit"
export const WITNESS_B = { top: 'hoodie', color: '#d1495b', head: 'none' };                              // witness who hears "smashed"
export const CAST = [YOU, RESEARCHER, WITNESS_A, WITNESS_B];
