package com.jc.notemaker.controller;

import com.jc.notemaker.model.Note;
import com.jc.notemaker.service.NoteService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping(path = "/api/v1/notes")
@CrossOrigin(origins = "http://localhost:5173")
public class NotesController {
    private final NoteService noteService;

    @PostMapping(path = "/create")
    public ResponseEntity<Object> create(@RequestBody Note note) {
        return this.noteService.create(note);
    }

    @PutMapping(path = "/update")
    public ResponseEntity<Object> update(@RequestBody Note note) {
        return this.noteService.update(note);
    }

    @DeleteMapping(path = "/delete/{id}")
    public ResponseEntity<Object> delete(@PathVariable Long id) {
        return this.noteService.delete(id);
    }

    @GetMapping(path = "/get/{id}")
    public Note get(@PathVariable Long id) {
        return this.noteService.get(id);
    }

    @GetMapping(path = "/getAll")
    public List<Note> getAll() {
        return this.noteService.getAll();
    }

    @PutMapping(path = "/addTag/{noteId}/{tagId}")
    public ResponseEntity<Object> addTag(@PathVariable Long noteId, @PathVariable Long tagId) {
        return this.noteService.addTagToNote(noteId, tagId);
    }

    @PutMapping(path = "/setTags/{noteId}")
    public ResponseEntity<Object> setTags(@PathVariable Long noteId, @RequestBody List<Long> tagIds) {
        return this.noteService.setTags(noteId, tagIds);
    }

    @PutMapping(path = "/removeTag/{noteId}/{tagId}")
    public ResponseEntity<Object> removeTag(@PathVariable Long noteId, @PathVariable Long tagId) {
        return this.noteService.removeTagFromNote(noteId, tagId);
    }

    @GetMapping(path = "/getNotesByTag/{tag}")
    public List<Note> getNotesByTag(@PathVariable String tag) {
        return this.noteService.getNotesByTag(tag);
    }

    @PutMapping(path = "/archive/{id}")
    public ResponseEntity<Object> archive(@PathVariable Long id) {
        return this.noteService.archive(id);
    }

}
