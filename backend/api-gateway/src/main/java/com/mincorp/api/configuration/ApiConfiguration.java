package com.mincorp.api.configuration;

import java.util.List;

import org.springframework.cloud.gateway.route.RouteLocator;
import org.springframework.cloud.gateway.route.builder.RouteLocatorBuilder;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

import org.springframework.security.config.annotation.web.reactive.EnableWebFluxSecurity;
import org.springframework.security.config.web.server.SecurityWebFiltersOrder;
import org.springframework.security.config.web.server.ServerHttpSecurity;
import org.springframework.security.web.server.SecurityWebFilterChain;

import org.springframework.web.cors.CorsConfiguration;
import org.springframework.web.cors.reactive.CorsConfigurationSource;
import org.springframework.web.cors.reactive.UrlBasedCorsConfigurationSource;

import com.mincorp.api.filter.JwtFilter;

@Configuration
@EnableWebFluxSecurity
public class ApiConfiguration {
    // Security Configuration
    @Bean
    SecurityWebFilterChain secure(
            ServerHttpSecurity http,
            CorsConfigurationSource corsConfigurationSource,
            JwtFilter jwtFilter
    ) {

        return http.cors(cors ->
                cors.configurationSource(corsConfigurationSource)
            ).csrf(csrf -> csrf.disable())
            .addFilterAt(jwtFilter,SecurityWebFiltersOrder.AUTHENTICATION)
            .authorizeExchange(exchange -> exchange
                // Public endpoints
                .pathMatchers(
                    "/api/user/addUser",
                    "/api/user/login"
                ).permitAll()

                // All remaining endpoints require authentication
                .anyExchange().authenticated()
            ).build();
    }

    // CORS Configuration
    @Bean
    CorsConfigurationSource configurationSource() {
        CorsConfiguration corsConfiguration =
                new CorsConfiguration();
        corsConfiguration.addAllowedOrigin(
                "http://localhost:3000"
        );
        corsConfiguration.setAllowedMethods(
                List.of(
                    "GET",
                    "POST",
                    "PUT",
                    "PATCH",
                    "DELETE",
                    "OPTIONS"
                )
        );
        corsConfiguration.setAllowedHeaders(List.of("*"));
        corsConfiguration.setAllowCredentials(false);
        UrlBasedCorsConfigurationSource source =
                new UrlBasedCorsConfigurationSource();
        source.registerCorsConfiguration(
                "/**",
                corsConfiguration
        );
        return source;
    }
    // Gateway Routes
    @Bean
    RouteLocator gatewayRoutes(RouteLocatorBuilder builder) {
        return builder.routes()
            .route("user-service",
                r -> r.path("/api/user/**")
                    .uri("lb://USER-SERVICE")
            ).route("prediction-service",
                r -> r.path("/api/predict/**")
                	.filters(f -> f.stripPrefix(2))
                    .uri("http://localhost:8082")
            ).build();
    }
}