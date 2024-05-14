package com.jc.notemaker.repository;

import com.jc.notemaker.model.Note;
import com.jc.notemaker.model.Tag;
import com.jc.notemaker.model.User;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface TagRepository extends JpaRepository<Tag, Long>{
    Optional<Tag> findTagById(Long id);

    List<Tag> findAllByUser(User user);
}
