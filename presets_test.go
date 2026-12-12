package main

import "testing"

func TestPresets(t *testing.T) {
	if len(presets) < 2 {
		t.Fatal("short list")
	}
	for _, name := range presets {
		if name == "" {
			t.Fatal("empty name")
		}
	}
}
// mgn8-b2cf
# c55zq6
