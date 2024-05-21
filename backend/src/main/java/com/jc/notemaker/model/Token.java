package com.jc.notemaker.model;

import com.fasterxml.jackson.annotation.JsonIgnore;
import jakarta.persistence.*;
import lombok.Data;

@Data
@Entity
@Table(name = "tokens")
public class Token {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;
    @Column(name = "token")
    private String token;
    @Column(name = "is_logged_out")
    private Boolean loggedOut;
    @ManyToOne
    @JsonIgnore
    @JoinColumn(name = "user_id")
    User user;

}
