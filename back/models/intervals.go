package models

var IntervalRoles = []string{
	"Perfect Unison", // 0
	"Minor Second",   // 1
	"Major Second",   // 2
	"Minor Third",    // 3
	"Major Third",    // 4
	"Perfect Fourth", // 5
	"Tritone",        // 6
	"Perfect Fifth",  // 7
	"Minor Sixth",    // 8
	"Major Sixth",    // 9
	"Minor Seventh",  // 10
	"Major Seventh",  // 11
}

type IntervalNode struct {
	Role  string // e.g., "Major Third"
	Index int    // 0–11 (semitone distance from tonic)
	Next  *IntervalNode
	Prev  *IntervalNode
}
