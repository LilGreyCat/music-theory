package models

type ScaleNote struct {
	Name string `json:"name"` // "C", "D#", etc.
	Role string `json:"role"` // "Root", "Major Second", etc.
}

func NewScaleNote(name, role string) ScaleNote {
	return ScaleNote{
		Name: name,
		Role: role,
	}
}

type Scale struct {
	Root  string      `json:"root"`
	Mode  string      `json:"mode"`
	Notes []ScaleNote `json:"notes"`
}

func NewScale(root, mode string, notes []ScaleNote) Scale {
	return Scale{
		Root:  root,
		Mode:  mode,
		Notes: notes,
	}
}
