# AIMS – Eureka Server

Agricultural Intelligence and Management System

## 1. Overview

The AIMS Eureka Server is the central service registry of the AIMS microservices ecosystem.

It provides service discovery and registration capabilities, allowing individual microservices to dynamically locate and communicate with one another without maintaining hardcoded hostnames and port numbers.

The Eureka Server acts as the Service Registry, maintaining information about the available microservice instances.

## 2. Responsibilities
Service registration and discovery.
Maintaining the registry of available microservices.
Supporting dynamic service discovery.
Providing service instance information to registered clients.
Supporting peer-to-peer registry replication in clustered deployments.
Improving service availability through service discovery.
## 3. Technology Stack
Technology	Version
Java	21
Spring Boot	3.5.16
Spring Cloud	2025.0.3
Spring Cloud Netflix Eureka Server	BOM managed
Gradle	Wrapper managed
## 4. Architecture

The Eureka Server acts as the service registry for the AIMS ecosystem.

Services planned for registration include:

AIMS API Gateway
Farmer Service
Crop Intelligence Service
Weather Service
Agricultural Advisory Service
Notification Service

Each microservice registers its service identifier and instance information with Eureka.

## 5. Configuration

The default application configuration is maintained in application.properties.

properties
spring.application.name=aims-eureka-server

server.port=8761

eureka.client.register-with-eureka=false
eureka.client.fetch-registry=false


The server runs independently as a standalone Eureka registry.

## 6. Running the Application

Build the application:

bash
./gradlew clean build


Run the Eureka Server:

bash
./gradlew bootRun

## 7. Eureka Dashboard

Once the application starts, the Eureka dashboard is available at:

http://localhost:8761

The dashboard provides visibility into registered service instances and their availability.

## 8. Service Discovery

Other AIMS microservices communicate with the Eureka Server using its service registry endpoint:

text
http://localhost:8761/eureka/


Microservices configured as Eureka clients can register themselves and retrieve the registry.

## 9. High Availability

The initial implementation uses a standalone Eureka Server.

Future deployments may introduce multiple Eureka Server instances configured as peers to support registry replication and improved availability.

## 10. Project Identity

AIMS – Agricultural Intelligence and Management System

The Eureka Server provides the service discovery foundation for the AIMS distributed architecture.