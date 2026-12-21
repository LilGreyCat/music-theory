package requests

import (
	"errors"
	"net/http"
)

type ScaleRequest struct {
	Root string
	Mode string
}

// ParseScaleRequest extracts the root and mode from the query string of a
// request and returns a ScaleRequest. If the request is missing either the root
// or mode, it returns an error.
func ParseScaleRequest(r *http.Request) (*ScaleRequest, error) {
	q := r.URL.Query()
	root := q.Get("root")
	mode := q.Get("mode")

	if root == "" {
		return nil, errors.New("missing root")
	}
	if mode == "" {
		return nil, errors.New("missing mode")
	}

	return &ScaleRequest{
		Root: root,
		Mode: mode,
	}, nil
}
