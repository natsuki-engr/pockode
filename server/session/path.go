package session

import "regexp"

var nonAlphanumericRegex = regexp.MustCompile(`[^a-zA-Z0-9]`)

// EncodePath encodes a file path by replacing all non-alphanumeric characters with hyphens.
// This matches Claude Code's convention for project session directories.
func EncodePath(path string) string {
	return nonAlphanumericRegex.ReplaceAllString(path, "-")
}
