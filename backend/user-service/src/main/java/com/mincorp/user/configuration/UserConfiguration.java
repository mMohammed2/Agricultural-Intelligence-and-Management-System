package com.mincorp.user.configuration;

import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;
import org.springframework.security.config.annotation.web.builders.HttpSecurity;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.security.web.SecurityFilterChain;

@Configuration
public class UserConfiguration {
	@Bean
    PasswordEncoder passwordEncodeur() {
        return new BCryptPasswordEncoder();
    }
    @Bean
    SecurityFilterChain secure(HttpSecurity http) throws Exception {
        return http
                .csrf(csrf -> csrf.disable())
                .cors(cors -> cors.disable())
                .authorizeHttpRequests(auth -> auth
                    .requestMatchers("/api/user/addUser","/api/user/login").permitAll()
                    .anyRequest().authenticated()
                )
                .build();
    }
}