# AIMS – Agricultural Intelligence and Management System

### Version 1.0

**Making agriculture smarter through Artificial Intelligence, real-time information, and intelligent farm management.**

AIMS (Agricultural Intelligence and Management System) is an AI-powered smart agriculture platform designed to help farmers make informed cultivation decisions through real-time weather information, agricultural market prices, and machine-learning-based crop recommendations.

The system combines a React frontend, a Spring Boot microservices backend, and a PyTorch-based machine learning service to create an integrated agricultural intelligence ecosystem.

---

## Project Vision

Agriculture involves multiple interconnected decisions, from selecting suitable crops and understanding environmental conditions to monitoring market trends and managing cultivated land.

AIMS aims to bring these capabilities together in a single platform.

Rather than treating crop recommendation as an isolated prediction problem, AIMS takes a broader approach by combining environmental data, agricultural market information, and machine learning to support data-driven agricultural decisions.

---

## Current Features – V1.0

### 1. Real-Time Weather Intelligence

- Integrates external weather APIs to retrieve weather information based on the location provided by the user.
- Provides location-specific weather insights.
- Helps users understand environmental conditions relevant to agricultural planning.

### 2. Agricultural Market Price Intelligence

- Integrates external market-price APIs.
- Retrieves agricultural commodity prices based on the user's provided location.
- Helps users understand local market trends and available price information.
- Provides additional market awareness when making cultivation decisions.

### 3. AI-Powered Crop Recommendation

AIMS includes a machine-learning-based crop recommendation engine developed using **PyTorch**.

The model considers seven agricultural parameters:

- Nitrogen (N)
- Phosphorus (P)
- Potassium (K)
- Soil pH
- Temperature
- Humidity
- Rainfall

The provided parameters are processed through a trained neural network to predict a suitable crop.

**Prediction output:**

- Recommended crop.
- Model prediction confidence percentage.

The machine learning service is deployed using FastAPI and Uvicorn and integrated into the Spring Boot microservices ecosystem.

### 4. Secure Microservices Architecture

The backend follows a microservices architecture using Spring Boot.

- Spring Security for authentication and authorization.
- Spring Cloud Gateway for centralized API routing.
- Spring Cloud Netflix Eureka for service discovery.
- Reactive Spring components for asynchronous request processing and service communication.
- Independent user management and machine learning services.

---

## Upcoming Features – Future Development

AIMS is designed to evolve into a more comprehensive agricultural management platform.

### 1. Crop Disease Detection

An image-based crop disease identification module.

Planned capabilities:

- Scan or upload images of affected crops.
- AI-based disease identification.
- Disease classification and preliminary information.
- Suggested preventive and management measures.

### 2. Farm Area and Cultivation Tracking

A farm management module that allows users to register and monitor their cultivated land.

Planned capabilities:

- Record the area allocated to a particular crop.
- Maintain multiple farm and cultivation records.
- Track planting dates and crop growth stages.
- Monitor cultivation progress.
- Maintain farm-level activity records.

### 3. Estimated Agricultural Income

Integration of cultivated area, selected crops, and market-price information to estimate potential agricultural returns.

Planned capabilities:

- Estimate potential production using crop-specific yield assumptions.
- Calculate estimated gross revenue using available market prices.
- Introduce cultivation cost tracking.
- Provide estimated profit and income analysis.

*All estimates will be indicative and dependent on yield assumptions, actual market prices, weather, and cultivation costs.*

### 4. Context-Aware Crop Recommendation

Future versions will extend the recommendation engine beyond the current seven input parameters.

Planned improvements include:

- Seasonal and time-of-year information.
- Sowing and harvesting periods.
- Geographic and climatic suitability.
- Historical weather patterns.
- Soil characteristics and regional agricultural conditions.
- Crop-specific cultivation requirements.

The objective is to develop a more generalized and context-aware agricultural recommendation system.

---

## Technology Stack

### Frontend

- React.js
- JavaScript
- HTML5
- CSS3
- Lucide React

### Backend and Microservices

- Java
- Spring Boot
- Spring Cloud Gateway
- Spring Cloud Netflix Eureka
- Spring Security
- Spring WebFlux / Reactive Spring

### Machine Learning and AI

- Python
- PyTorch
- FastAPI
- Uvicorn
- NumPy
- Pandas
- Scikit-learn
- Joblib

### External Integrations

- Weather API
- Agricultural Market Price API

---

## System Architecture

AIMS follows a distributed microservices architecture with an independently deployed machine learning service.

### Microservices and Port Configuration

| Service | Port | Technology |
|---|---:|---|
| Eureka Discovery Server | 8761 | Spring Cloud Netflix Eureka |
| API Gateway | 8080 | Spring Cloud Gateway |
| User Service | 8081 | Spring Boot, Spring Security |
| ML Prediction Service | 8082 | FastAPI, PyTorch, Uvicorn |

### Request Flow

1. The React frontend communicates with the backend through the API Gateway.
2. The API Gateway routes requests to the appropriate microservice.
3. Eureka provides service discovery.
4. The User Service handles user-related functionality and security.
5. Crop prediction requests are forwarded to the FastAPI machine learning service.
6. The trained PyTorch model processes agricultural parameters and returns the predicted crop and confidence score.

---

## Long-Term Vision

AIMS aims to develop into a generalized agricultural intelligence and management ecosystem.

The long-term objective is to connect crop selection, disease identification, environmental intelligence, agricultural market awareness, and farm-level management into a unified platform.

**From deciding what to grow to understanding how to manage and evaluate cultivation – AIMS aims to support the agricultural decision-making journey.**

---

## Project Information

**Project Name:** Agricultural Intelligence and Management System

**Abbreviation:** AIMS

**Version:** 1.0

**Domain:** Artificial Intelligence | Smart Agriculture | Machine Learning | Distributed Systems

**Architecture:** React + Spring Boot Microservices + PyTorch ML Service

---

## Project Demo

Watch AIMS in action:
[https://github.com/mMohammed2/Agricultural-Intelligence-and-Management-System/blob/main/videos/AIMS demo.mp4](https://github.com/mMohammed2/Agricultural-Intelligence-and-Management-System/blob/main/AIMS%20demo.mp4)

---

## Future Development

AIMS is an evolving project, and future releases will focus on expanding its agricultural intelligence capabilities, improving recommendation accuracy, and introducing more comprehensive farm management features.

Contributions, suggestions, and ideas for improving smart agriculture solutions are welcome.

---

*Built with the vision of making agricultural decisions more intelligent, informed, and accessible.* 
