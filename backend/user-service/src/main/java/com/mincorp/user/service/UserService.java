package com.mincorp.user.service;

import java.util.Optional;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Service;
import org.springframework.security.crypto.password.PasswordEncoder;

import com.mincorp.user.bean.User;
import com.mincorp.user.bean.dto.AddUserRequest;
import com.mincorp.user.bean.dto.AuthUserRequest;
import com.mincorp.user.repository.UserRepository;


@Service
public class UserService {

    @Autowired
    private UserRepository repo;

    @Autowired
    private PasswordEncoder passwordEncoder;

    public User addUser(AddUserRequest request) {

        if (repo.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }

        if (repo.existsByPhone(request.getPhone())) {
            throw new RuntimeException("Phone already exists");
        }

        User user = new User();

        user.setFirstName(request.getFirst_name());
        user.setMiddleName(request.getMiddle_name());
        user.setLastName(request.getLast_name());
        user.setEmail(request.getEmail());
        user.setPhone(request.getPhone());
        user.setLocation(request.getLocation());
        
        user.setPasswordHash(
            passwordEncoder.encode(request.getPassword())
        );

        return repo.save(user);
    }

    public User authorizeUser(AuthUserRequest request) {

        Optional<User> optionalUser =
                repo.findByEmail(request.getEmail());
        
        if (optionalUser.isEmpty()) {
            return null;
        }

        User user = optionalUser.get();

        if (passwordEncoder.matches(
                request.getPassword(),
                user.getPasswordHash())) {
            return user;
        }

        return null;
    }
}