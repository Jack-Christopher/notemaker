package com.jc.notemaker.controller;

import com.jc.notemaker.model.Tag;
import com.jc.notemaker.service.TagService;
import lombok.AllArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@AllArgsConstructor
@RequestMapping(path = "api/v1/tags")
@CrossOrigin(origins = "http://localhost:5173")
public class TagController {
    private final TagService tagService;

    @PostMapping(path = "/create")
    public ResponseEntity<Object> create(@RequestBody Tag tag) {
        return this.tagService.create(tag);
    }

    @PutMapping(path = "/update")
    public ResponseEntity<Object> update(@RequestBody Tag tag) {
        return this.tagService.update(tag);
    }

    @DeleteMapping(path = "/delete/{id}")
    public ResponseEntity<Object> delete(@PathVariable Long id) {
        return this.tagService.delete(id);
    }

    @GetMapping(path = "/get/{id}")
    public Tag get(@PathVariable Long id) {
        return this.tagService.get(id);
    }

    @GetMapping(path = "/getAll")
    public List<Tag> getAll() {
        return this.tagService.getAll();
    }
}