# AIMS – API Gateway

Agricultural Intelligence and Management System

## 1. Overview

The AIMS API Gateway serves as the centralized entry point for external clients accessing the AIMS microservices ecosystem.

It is responsible for routing incoming HTTP requests to their respective backend microservices using service discovery and client-side load balancing.

The API Gateway abstracts the internal microservice architecture from external consumers, providing a consistent interface for frontend applications and other authorized clients.

## 2. Responsibilities
Centralized request routing.
Service discovery through Eureka.
Client-side load balancing.
Cross-origin resource sharing (CORS) configuration.
Authentication and authorization integration.
JWT token validation.
Request and response filtering.
Health monitoring and metrics exposure.
Distributed tracing and observability.
## 3. Technology Stack
Technology	Version
Java	21
Spring Boot	3.5.16
Spring Cloud	2025.0.3
Spring Cloud Gateway	BOM managed
Spring Cloud Netflix Eureka Client	BOM managed
Spring Cloud LoadBalancer	BOM managed
Spring Security	BOM managed
OAuth2 Resource Server	BOM managed
Micrometer	BOM managed
OpenTelemetry	BOM managed
Gradle	Wrapper managed
## 4. Architecture

The API Gateway communicates with the Eureka Server to discover registered AIMS microservices.

The intended request flow is:

Frontend Applications
        |
        v
    API Gateway
        |
        v
  Eureka Discovery
        |
        v
  Service Selection
        |
        v
  Target Microservice
        |
        v
      Response


Planned backend services include:

Farmer Service
Crop Intelligence Service
Weather Service
Agricultural Advisory Service
Notification Service
## 5. Configuration

The application uses application.properties.

Default configuration:

properties
spring.application.name=aims-api-gateway

server.port=8080

eureka.client.service-url.defaultZone=http://localhost:8761/eureka/

eureka.client.register-with-eureka=true
eureka.client.fetch-registry=true

eureka.instance.prefer-ip-address=true


The gateway uses Eureka for service discovery and Spring Cloud LoadBalancer for selecting available service instances.

## 6. API Routing

The gateway supports routing requests to backend services.

Example public endpoints:

/api/user/**


Internal destinations will use service identifiers discovered through Eureka.

Example:


lb://USER-SERVICE


Public routes will be explicitly configured to maintain a consistent API structure.

## 7. Security

The gateway includes Spring Security and OAuth2 Resource Server dependencies.

The planned security architecture includes:

JWT-based authentication.
OAuth2 Resource Server integration.
Token validation.
Authorization policies.
Centralized security enforcement.
Secure communication between services where required.

## 8. Observability

The gateway includes the following observability components:

Spring Boot Actuator for health checks and application monitoring.
Micrometer Prometheus Registry for metrics collection.
Micrometer Tracing for distributed tracing.
OpenTelemetry OTLP Exporter for trace export.

These capabilities will help monitor API traffic, service health, request latency, and distributed request execution.

## 9. CORS

The development environment allows the frontend application running at:

http://localhost:3000

Cross-origin access will be explicitly configured through the gateway.

Production environments will use approved frontend origins.

## 10. Running the Application

Ensure the Eureka Server is running first.

Build the application:

./gradlew clean build
or 
gradlew.bat clean build


Start the API Gateway:

./gradlew bootRun
or
gradlew.bat bootRun

The API Gateway will be available at:

http://localhost:8080

## 11. Monitoring

The gateway exposes Spring Boot Actuator endpoints for application health and monitoring.

The initial health endpoint is:

http://localhost:8080/actuator/health

Additional monitoring and metrics endpoints will be configured as required.

## 12. Project Identity

AIMS – Agricultural Intelligence and Management System

The API Gateway provides a unified, secure, and scalable communication layer between external applications and the AIMS microservices ecosystem.