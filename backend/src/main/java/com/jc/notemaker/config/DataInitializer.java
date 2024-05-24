package com.jc.notemaker.config;

import com.jc.notemaker.model.Role;
import com.jc.notemaker.model.User;
import com.jc.notemaker.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class DataInitializer {

    @Bean
    public CommandLineRunner init(UserRepository userRepository) {
        return args -> {
            if (userRepository.count() == 0) {
                PasswordEncoder passwordEncoder = new BCryptPasswordEncoder();
                User defaultUser = new User();
                defaultUser.setUsername("user");
                defaultUser.setPassword(passwordEncoder.encode("12345"));
                defaultUser.setRole(Role.USER);
                userRepository.save(defaultUser);
            }
        };
    }
}
