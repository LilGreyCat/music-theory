package requests

import (
	"errors"
	"net/http"
)

type ScaleRequest struct {
	Root string
	Mode string
}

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
