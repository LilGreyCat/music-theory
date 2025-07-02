package music

import "testing"

func TestBuildScale_DsharpAeolian(t *testing.T) {
	scale, err := BuildScale("D#", "Aeolian")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	expected := []string{"D#", "E#", "F#", "G#", "A#", "B", "C#"}
	if len(scale.Notes) != len(expected) {
		t.Fatalf("expected %d notes, got %d", len(expected), len(scale.Notes))
	}
	for i, n := range scale.Notes {
		if n.Name != expected[i] {
			t.Errorf("note %d: expected %s, got %s", i, expected[i], n.Name)
		}
	}
}

func TestBuildScale_CSharpLydian(t *testing.T) {
	scale, err := BuildScale("C#", "Lydian")
	if err != nil {
		t.Fatalf("unexpected error: %v", err)
	}
	expected := []string{"C#", "D#", "E#", "F##", "G#", "A#", "B#"}
	if len(scale.Notes) != len(expected) {
		t.Fatalf("expected %d notes, got %d", len(expected), len(scale.Notes))
	}
	for i, n := range scale.Notes {
		if n.Name != expected[i] {
			t.Errorf("note %d: expected %s, got %s", i, expected[i], n.Name)
		}
	}
}
