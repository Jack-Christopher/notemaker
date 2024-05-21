package com.jc.notemaker.model;

import lombok.AllArgsConstructor;
import lombok.Data;
import lombok.Getter;
import lombok.Setter;

@AllArgsConstructor
@Data
public class AuthenticationResponse {
    private String token;
}
