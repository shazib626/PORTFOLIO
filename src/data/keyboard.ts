// Standard-ish keyboard layout, described in "unit" widths (1u = one normal key).
// Rows are laid out top to bottom. Each key can optionally carry a `section`
// id — clicking that key flies the camera in and opens that section panel.

export type SectionId = "about" | "projects" | "skills" | "contact" | "tagline";

export type KeyDef = {
  label: string;
  width: number; // in key-units (1 = standard key)
  section?: SectionId;
  accent?: boolean; // visually highlighted key (esc, enter, etc.)
};

export const KEY_UNIT = 0.22; // world-space size of 1u, tweak to resize whole board
export const KEY_GAP = 0.02;

export const keyboardRows: KeyDef[][] = [
  // function row
  [
    { label: "esc", width: 1, accent: true },
    { label: "", width: 0.6 },
    { label: "F1", width: 1 },
    { label: "F2", width: 1 },
    { label: "F3", width: 1 },
    { label: "F4", width: 1 },
    { label: "", width: 0.5 },
    { label: "F5", width: 1 },
    { label: "F6", width: 1 },
    { label: "F7", width: 1 },
    { label: "F8", width: 1 },
    { label: "", width: 0.5 },
    { label: "F9", width: 1 },
    { label: "F10", width: 1 },
    { label: "F11", width: 1 },
    { label: "F12", width: 1 },
  ],
  // number row
  [
    { label: "`", width: 1 },
    { label: "1", width: 1 },
    { label: "2", width: 1, section: "projects", accent: true },
    { label: "3", width: 1 },
    { label: "4", width: 1 },
    { label: "5", width: 1 },
    { label: "6", width: 1 },
    { label: "7", width: 1 },
    { label: "8", width: 1 },
    { label: "9", width: 1 },
    { label: "0", width: 1 },
    { label: "-", width: 1 },
    { label: "=", width: 1 },
    { label: "back", width: 2 },
  ],
  // qwerty row
  [
    { label: "tab", width: 1.5 },
    { label: "Q", width: 1 },
    { label: "W", width: 1 },
    { label: "E", width: 1 },
    { label: "R", width: 1 },
    { label: "T", width: 1 },
    { label: "Y", width: 1 },
    { label: "U", width: 1 },
    { label: "I", width: 1 },
    { label: "O", width: 1 },
    { label: "P", width: 1, section: "skills", accent: true },
    { label: "[", width: 1 },
    { label: "]", width: 1 },
    { label: "\\", width: 1.5 },
  ],
  // home row
  [
    { label: "caps", width: 1.75 },
    { label: "A", width: 1 },
    { label: "S", width: 1 },
    { label: "D", width: 1 },
    { label: "F", width: 1 },
    { label: "G", width: 1 },
    { label: "H", width: 1 },
    { label: "J", width: 1 },
    { label: "K", width: 1 },
    { label: "L", width: 1 },
    { label: ";", width: 1 },
    { label: "'", width: 1 },
    { label: "enter", width: 2.25, section: "about", accent: true },
  ],
  // bottom letter row
  [
    { label: "shift", width: 2.25 },
    { label: "Z", width: 1 },
    { label: "X", width: 1 },
    { label: "C", width: 1, section: "contact", accent: true },
    { label: "V", width: 1 },
    { label: "B", width: 1 },
    { label: "N", width: 1 },
    { label: "M", width: 1 },
    { label: ",", width: 1 },
    { label: ".", width: 1 },
    { label: "/", width: 1 },
    { label: "shift", width: 2.75 },
  ],
  // space row
  [
    { label: "ctrl", width: 1.25 },
    { label: "win", width: 1.25 },
    { label: "alt", width: 1.25 },
    { label: "space", width: 6.25, section: "tagline", accent: true },
    { label: "alt", width: 1.25 },
    { label: "fn", width: 1.25 },
    { label: "menu", width: 1.25 },
    { label: "ctrl", width: 1.25 },
  ],
];

export const sectionCopy: Record<
  SectionId,
  { title: string; label: string }
> = {
  about: { title: "About Me", label: "ENTER" },
  projects: { title: "Projects", label: "2" },
  skills: { title: "Skills", label: "P" },
  contact: { title: "Contact", label: "C" },
  tagline: { title: "", label: "SPACE" },
};
