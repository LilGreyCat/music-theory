package models

type ScaleNote struct {
	Name string // "C", "D#", etc.
	Role string // "Root", "Major Second", etc.
}

type Scale struct {
	Root  string
	Mode  string
	Notes []ScaleNote
}
