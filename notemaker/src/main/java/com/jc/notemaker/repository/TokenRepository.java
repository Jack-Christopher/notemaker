package com.jc.notemaker.repository;

import com.jc.notemaker.model.Token;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;

import java.util.List;
import java.util.Optional;

public interface TokenRepository extends JpaRepository<Token, Long> {
    Optional<Token> findByToken(String token);

    @Query("""
            SELECT t
            FROM Token t
            inner join User u on t.user.id = u.id
            WHERE t.user.id = :userId and t.loggedOut = false
            """)
    List<Token> findAllTokensByUser(Long userId);
}
