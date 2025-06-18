package models

type ScaleNote struct {
	Name string `json:"name"` // "C", "D#", etc.
	Role string `json:"role"` // "Root", "Major Second", etc.
}

type Scale struct {
	Root  string      `json:"root"`
	Mode  string      `json:"mode"`
	Notes []ScaleNote `json:"notes"`
}
