package com.jc.notemaker.service;

import com.jc.notemaker.model.Tag;
import com.jc.notemaker.model.User;
import com.jc.notemaker.repository.TagRepository;
import lombok.AllArgsConstructor;
import lombok.RequiredArgsConstructor;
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
public class TagService {
    private final TagRepository tagRepository;

    public ResponseEntity<Object> create(Tag tag) {
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        tag.setUser(user);
        this.tagRepository.save(tag);
        data.put("tag", tag);
        data.put("message", "Tag created successfully");

        return new ResponseEntity<>(
                data,
                HttpStatus.CREATED
        );
    }

    public ResponseEntity<Object> update(Tag tag) {
        Optional<Tag> tagRes = this.tagRepository.findById(tag.getId());
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isTagMine = tagRes.isPresent() && tagRes.get().getUser().getUsername().equals(user.getUsername());

        if (isTagMine) {
            tag.setUser(user);
            this.tagRepository.save(tag);

            data.put("tag", tag);
            data.put("message", "Tag updated successfully");

            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("message", "Tag not found or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.NOT_FOUND
            );
        }
    }

    public ResponseEntity<Object> delete(Long id) {
        Optional<Tag> tagRes = this.tagRepository.findById(id);
        HashMap<String, Object> data = new HashMap<>();

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isTagMine = tagRes.isPresent() && tagRes.get().getUser().getUsername().equals(user.getUsername());

        if (isTagMine) {
            this.tagRepository.deleteById(id);
            data.put("message", "Tag deleted successfully");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.ACCEPTED
            );
        } else {
            data.put("message", "Tag not found or does not belong to you");
            return new ResponseEntity<>(
                    data,
                    HttpStatus.NOT_FOUND
            );
        }
    }

    public Tag get(Long id) {
        Optional<Tag> tagRes = this.tagRepository.findById(id);

        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        boolean isTagMine = tagRes.isPresent() && tagRes.get().getUser().getUsername().equals(user.getUsername());

        if (!isTagMine) {
            return null;
        } else {
            return tagRes.orElse(null);
        }
    }

    public List<Tag> getAll() {
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        User user = (User) authentication.getPrincipal();

        return this.tagRepository.findAllByUser(user);
    }
}
