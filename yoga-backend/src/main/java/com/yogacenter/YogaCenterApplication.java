package com.yogacenter;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

@SpringBootApplication
public class YogaCenterApplication {
    public static void main(String[] args) {
        SpringApplication.run(YogaCenterApplication.class, args);
    }

    @org.springframework.context.annotation.Bean
    public org.springframework.boot.CommandLineRunner demo(com.yogacenter.repository.UserRepository userRepository, org.springframework.security.crypto.password.PasswordEncoder passwordEncoder) {
        return (args) -> {
            if (userRepository.findByUsername("admin").isEmpty()) {
                com.yogacenter.model.User user = new com.yogacenter.model.User();
                user.setUsername("admin");
                user.setPassword(passwordEncoder.encode("admin123"));
                user.setEmail("admin@example.com");
                user.setRole("ADMIN");
                userRepository.save(user);
                System.out.println("Admin user created: admin / admin123");
            }
        };
    }
}
