package com.jc.notemaker.service;

import com.jc.notemaker.model.Note;
import com.jc.notemaker.model.Tag;
import com.jc.notemaker.model.User;
import com.jc.notemaker.repository.NoteRepository;
import com.jc.notemaker.repository.TagRepository;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;

import java.util.HashMap;
import java.util.List;
import java.util.Optional;

@Service
@AllArgsConstructor
@RequiredArgsConstructor
public class NoteService {
    @Autowired
    private NoteRepository noteRepository;
    @Autowired
    private TagRepository tagRepository;


    public ResponseEntity<Object> create(Note note) {
        Optional<Note> res = this.noteRepository.findNoteByTitle(note.getTitle());
        HashMap<String, Object> data = new HashMap<>();

        if (res.isPresent()) {
            data.put("error", true);
            data.put("message", "A note with the same title already exists");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.CONFLICT
            );
        } else {
            Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
            User user = (User) authentication.getPrincipal();

            note.setUser(user);
            this.noteRepository.save(note);
            data.put("note", note);
            data.put("message", "Note created successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.CREATED
            );
        }
    }

    public ResponseEntity<Object> update(Note note) {
        Optional<Note> noteRes = this.noteRepository.findById(note.getId());
        HashMap<String, Object> data = new HashMap<>();
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isNoteMine = noteRes.isPresent() && noteRes.get().getUser().getUsername().equals(user.getUsername());

        if (isNoteMine) {
            note.setUser(user);
            this.noteRepository.save(note);
            data.put("note", note);
            data.put("message", "Note updated successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note does not exist or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.CONFLICT
            );
        }
    }

    public ResponseEntity<Object> delete(Long id) {
        Optional<Note> noteRes = this.noteRepository.findById(id);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isNoteMine = noteRes.isPresent() && noteRes.get().getUser().getUsername().equals(user.getUsername());

        if (isNoteMine) {
            this.noteRepository.deleteById(id);
            data.put("message", "Note deleted successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note does not exist or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.CONFLICT
            );
        }
    }

    public Note get(Long id) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        Note note = noteRepository.findById(id).orElse(null);

        boolean isNoteMine = note != null && note.getUser().getUsername().equals(user.getUsername());
        if (isNoteMine) {
            return note;
        } else {
            return null;
        }
    }

    public List<Note> getAll() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        return noteRepository.findAllByUser(user);
    }

    public List<Note> getNotesByTag(String tag) {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();
        List<Note> notes = noteRepository.findAllByUser(user);
        List<Note> notesWithTag = List.of();

        for (Note note : notes) {
            for (Tag noteTag : note.getTags()) {
                if (noteTag.getName().equals(tag)) {
                    notesWithTag.add(note);
                }
            }
        }

        return notesWithTag;
    }

    public ResponseEntity<Object> addTagToNote(Long noteId, Long tagId) {
        Optional<Note> noteRes = this.noteRepository.findById(noteId);
        Optional<Tag> tagRes = this.tagRepository.findTagById(tagId);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isNoteMine = noteRes.isPresent() && noteRes.get().getUser().getUsername().equals(user.getUsername());
        boolean isTagMine = tagRes.isPresent() && tagRes.get().getUser().getUsername().equals(user.getUsername());

        if (isNoteMine && isTagMine) {
            Note note = noteRes.get();
            Tag tag = tagRes.get();
            note.getTags().add(tag);
            this.noteRepository.save(note);
            data.put("note", note);
            data.put("message", "Tag added to note successfully");

            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note or tag does not exist or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.CONFLICT
            );

        }
    }

    public ResponseEntity<Object> removeTagFromNote(Long noteId, Long tagId) {
        Optional<Note> noteRes = this.noteRepository.findById(noteId);
        Optional<Tag> tagRes = this.tagRepository.findTagById(tagId);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        Note note = noteRes.orElse(null);
        Tag tag = tagRes.orElse(null);

        boolean isNoteMine = note != null && note.getUser().getUsername().equals(user.getUsername());
        boolean isTagMine = tag != null && tag.getUser().getUsername().equals(user.getUsername());

        if (isNoteMine && isTagMine) {
            note.getTags().remove(tag);
            this.noteRepository.save(note);
            data.put("note", note);
            data.put("message", "Tag removed from note successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note or tag does not exist or don't belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.NOT_FOUND
            );
        }
    }

    public ResponseEntity<Object> setTags(Long noteId, List<Long> tagIds) {
        Optional<Note> noteRes = this.noteRepository.findById(noteId);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        Note note = noteRes.orElse(null);
        boolean isNoteMine = note != null && note.getUser().getUsername().equals(user.getUsername());

        if (isNoteMine) {
            note.getTags().clear();
            for (Long tagId : tagIds) {
                Optional<Tag> tagRes = this.tagRepository.findTagById(tagId);
                Tag tag = tagRes.orElse(null);
                boolean isTagMine = tag != null && tag.getUser().getUsername().equals(user.getUsername());
                if (tag != null && isTagMine) {
                    note.getTags().add(tag);
                }
            }
            this.noteRepository.save(note);
            data.put("note", note);
            data.put("tags", note.getTags());
            data.put("tagIds", tagIds);
            data.put("message", "Tags set for note successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note does not exist or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.NOT_FOUND
            );
        }
    }

    public ResponseEntity<Object> archive(Long id) {
        Optional<Note> noteRes = this.noteRepository.findById(id);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        Note note = noteRes.orElse(null);
        boolean isNoteMine = note != null && note.getUser().getUsername().equals(user.getUsername());

        if (isNoteMine) {
            note.setIsArchived( !note.getIsArchived() );
            this.noteRepository.save(note);
            String message = "Note " + (note.getIsArchived() ? "archived" : "unarchived") + " successfully";
            data.put("message", message);
            data.put("note", note);
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("error", true);
            data.put("message", "Note does not exist or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.NOT_FOUND
            );
        }
    }
}
