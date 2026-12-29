package com.infosys.farmxchain.config;

import com.infosys.farmxchain.entity.Role;
import com.infosys.farmxchain.entity.User;
import com.infosys.farmxchain.entity.UserStatus;
import com.infosys.farmxchain.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.crypto.password.PasswordEncoder;

@Configuration
public class AdminBootstrap {
    @Bean
    CommandLineRunner initializeAdmin(UserRepository users, PasswordEncoder encoder) {
        return args -> {
            String email = System.getenv("BOOTSTRAP_ADMIN_EMAIL");
            String password = System.getenv("BOOTSTRAP_ADMIN_PASSWORD");
            if (email == null || password == null || password.length() < 12) return;
            if (users.findByEmail(email).isPresent()) return;
            users.save(User.builder().name("FarmXChain Admin").email(email)
                    .password(encoder.encode(password)).role(Role.ADMIN)
                    .status(UserStatus.ACTIVE).isVerified(true).build());
        };
    }
}
