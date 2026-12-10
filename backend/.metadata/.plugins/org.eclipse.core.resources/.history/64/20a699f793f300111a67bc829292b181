package com.mincorp.user.controller;

import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import jakarta.validation.Valid;

import com.mincorp.user.bean.User;
import com.mincorp.user.bean.dto.AddUserRequest;
import com.mincorp.user.bean.dto.AuthUserRequest;
import com.mincorp.user.service.UserService;
import com.mincorp.user.service.JwtService;

@RestController
@RequestMapping("/api/user")
public class UserController {

    @Autowired
    private UserService service;

    @Autowired
    private JwtService jwtService;

    @PostMapping("/addUser")
    public ResponseEntity<?> addUser(
            @Valid @RequestBody AddUserRequest request) {

        User user = service.addUser(request);

        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body("User created successfully. ID: " + user.getUserId());
    }

    @PostMapping("/login")
    public ResponseEntity<?> login(
            @Valid @RequestBody AuthUserRequest request) {

        User user = service.authorizeUser(request);

        if (user != null) {

            // Generate JWT token
            String token = jwtService.generateToken(user.getEmail());

            return ResponseEntity.ok(
                    java.util.Map.of(
                            "message", "Login successful!",
                            "token", token
                    )
            );
        }

        return ResponseEntity
                .status(HttpStatus.UNAUTHORIZED)
                .body("Invalid email or password");
    }
}
