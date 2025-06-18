package legacy

import (
	"music-theory/constants"
)

// Old code, not used anymore

// NewIntervalCircle creates a circular doubly linked list of intervals
func NewIntervalCircle() *IntervalNode {
	nodes := make([]*IntervalNode, 12)

	// Step 1: Create all nodes
	for i, role := range constants.IntervalRoles {
		nodes[i] = &IntervalNode{
			Role:  role,
			Index: i,
		}
	}

	// Step 2: Link the nodes circularly
	for i := range make([]int, 12) {
		nodes[i].Next = nodes[(i+1)%12]
		nodes[i].Prev = nodes[(i+11)%12]
	}

	return nodes[0] // return root: "Perfect Unison"
}

// GenerateIntervalCircle creates a circular doubly linked list of intervals
func GenerateIntervalCircle() *IntervalNode {
	var head, prev *IntervalNode
	for i, role := range constants.IntervalRoles {
		node := &IntervalNode{
			Role:  role,
			Index: i,
		}
		if head == nil {
			head = node
		} else {
			node.Prev = prev
			prev.Next = node
		}
		prev = node
	}
	// Close the circle
	head.Prev = prev
	prev.Next = head
	return head
}

type IntervalNode struct {
	Role  string // e.g., "Major Third"
	Index int    // 0–11 (semitone distance from tonic)
	Next  *IntervalNode
	Prev  *IntervalNode
}
