// Package ui hands the files of this repo to the bot. Nothing else in here is Go.
package ui

import "embed"

// Files holds the Discord messages and the web pages.
//
//go:embed messages/*.js pages
var Files embed.FS
