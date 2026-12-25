# Glory Textiles – Inventory Management System (IMS)

A microservices-based Inventory Management System developed for Glory Textiles to simplify vendor management, material tracking, purchase entry and purchase reporting.

The application combines independent Java Spring Boot backend services with a React frontend. It follows a service-oriented architecture, where individual services handle vendor information, material management and inventory operations through REST APIs, with separate MySQL databases.

An important part of the project is its automated Jenkins CI/CD pipeline, integrated with JUnit testing and SonarQube static code analysis to support build verification, code quality checks and deployment.

## Key Features

- **Vendor Management:** Retrieve vendor information from the database through REST APIs.
- **Material Management:** Fetch material categories, category-specific material types and measurement units.
- **Purchase Management:** Record purchase details, including vendor, material, quantity, unit, brand, purchase date and purchase amount.
- **Purchase Reporting:** Retrieve purchase records using vendor selection and date-range filters.
- **Frontend Integration:** React-based interface integrated with backend microservices.
- **Form Validation:** Validate purchase forms and provide feedback for invalid or incomplete submissions.
- **API Response Handling:** Display appropriate messages when backend APIs return empty results.
- **Purchase Confirmation:** Display successful purchase submission feedback and transaction details.

## Technology Stack

| Category | Technologies |
|---|---|
| Backend | Java, Spring Boot |
| Architecture | Microservices, Layered Architecture |
| API Communication | REST APIs |
| Persistence | Spring Data JPA, Hibernate ORM |
| Database | MySQL |
| Frontend | React.js, JavaScript |
| Build Tool | Maven |
| CI/CD | Jenkins |
| Static Code Analysis | SonarQube |
| Testing | JUnit |
| Deployment | Apache Tomcat |
| Development Tools | Git, GitHub, Postman, Eclipse, VS Code |

## System Architecture

The application consists of three backend microservices and a React frontend.

```text
                    React Frontend
                         |
                    REST APIs
                         |
          +--------------+--------------+
          |              |              |
          v              v              v
     Vendor Service  Material Service  Inventory
        :8087            :8090         Service :8081
          |              |              |
          v              v              v
       Vendor DB      Material DB   Inventory DB
          |              |              |
          +--------------+--------------+
                       MySQL
```

### Backend Microservices

**1. Vendor Service**
- Provides vendor information through REST endpoints.
- Retrieves vendor records from its MySQL database.

**2. Material Service**
- Provides material category information.
- Retrieves material types based on category IDs.
- Provides measurement units associated with material categories.

**3. Inventory Service**
- Handles purchase-related operations.
- Saves purchase details through REST APIs.
- Supports purchase retrieval for reporting based on vendor and date range.

### Frontend Application

The React frontend provides the interface for interacting with the inventory system.

It includes:
- Home screen with navigation to purchase entry and reports.
- Purchase entry form with vendor and material selection.
- Category-dependent material information.
- Purchase submission and success confirmation.
- Purchase reports with vendor and date filters.
- Form validation and empty-result feedback.

## CI/CD Pipeline with Jenkins

Implemented a Jenkins-based CI/CD pipeline to automate the build, testing, code analysis and deployment workflow for the backend services.

### Pipeline Workflow

```mermaid
flowchart TD
    A[Source Code Checkout] --> B[Tool Installation]
    B --> C[Maven Build]
    C --> D[JUnit Unit Tests]
    D --> E[SonarQube Static Analysis]
    E --> F[SonarQube Quality Gate]
    F --> G[Deploy to Apache Tomcat]
    G --> H[Deployment Verification]
```

### Pipeline Stages

| Stage | Description |
|---|---|
| Checkout SCM | Retrieve the project source code from the source repository. |
| Tool Installation | Prepare the required build tools and environment. |
| Build | Compile and build the Spring Boot application using Maven. |
| Unit Tests | Execute the configured JUnit test cases. |
| SonarQube Analysis | Perform static code analysis to assess source-code quality. |
| Quality Gate | Check the SonarQube quality-gate result as part of the pipeline. |
| Deployment | Deploy the application to the configured Apache Tomcat environment. |
| Verification | Verify the deployment and application availability. |

### Benefits of the CI/CD Workflow

- Automated application build and verification.
- Integration of unit testing into the delivery pipeline.
- Static code quality analysis using SonarQube.
- Quality-gate checks before deployment.
- Reduced manual effort in repetitive build and deployment activities.
- A structured and repeatable development-to-deployment workflow.

## Static Code Analysis Using SonarQube

Integrated SonarQube into the Jenkins pipeline to perform static analysis of the backend source code.

The pipeline includes dedicated stages for SonarQube analysis and quality-gate verification.

The analysis helps assess code quality and identify potential maintainability and reliability concerns before deployment.

This makes code-quality verification part of the continuous integration workflow rather than relying only on successful compilation.

## API Endpoints

### Vendor Service

Base URL: `http://localhost:8087`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/vendor/controller/getVendors` | Retrieve vendor list |

### Material Service

Base URL: `http://localhost:8090`

| Method | Endpoint | Description |
|---|---|---|
| GET | `/material/controller/getMaterialCategories` | Retrieve material categories |
| GET | `/material/controller/getMaterialCategoryById/{categoryId}` | Retrieve category details |
| GET | `/type/controller/getTypeDetails` | Retrieve material types |
| GET | `/type/controller/getTypeDetailsByCategoryId/{categoryId}` | Retrieve types by category |
| GET | `/unit/controller/getUnitDetails` | Retrieve measurement units |
| GET | `/unit/controller/getUnitsByCategoryId/{categoryId}` | Retrieve units by category |

### Inventory Service

Base URL: `http://localhost:8081`

| Method | Endpoint | Description |
|---|---|---|
| POST | `/addPurchaseDetails` | Save purchase details |

The inventory service also supports purchase retrieval through the reporting functionality. Refer to the controller implementation for the exact reporting endpoint.

## Running the Project Locally

### Prerequisites

- Java JDK
- Maven
- MySQL Server
- Node.js and npm

### 1. Clone the Repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd <YOUR_PROJECT_DIRECTORY>
```

### 2. Configure MySQL Databases

Create separate MySQL databases for the backend microservices.

Configure the respective `application.properties` files:

```properties
spring.datasource.url=jdbc:mysql://localhost:3306/your_database_name
spring.datasource.username=your_username
spring.datasource.password=your_password
```

Import the respective `import.sql` file into the appropriate database as required.

Use your own local credentials and do not commit passwords to GitHub.

### 3. Run Backend Microservices

Open each backend service as a Maven project and execute:

```bash
mvn clean compile
mvn spring-boot:run
```

Run each service separately.

| Microservice | Port |
|---|---:|
| Vendor Service | 8087 |
| Material Service | 8090 |
| Inventory Service | 8081 |

### 4. Run the React Frontend

Navigate to the frontend directory:

```bash
npm install
npm run dev
```

Open:

```text
http://localhost:5173
```

### 5. Verify the Application

Ensure that all MySQL databases and backend microservices are running successfully and that the frontend can communicate with the REST APIs.

## Testing and Verification

The project includes JUnit tests for relevant vendor and material controllers, services and data-access components.

Backend services can be built using:

```bash
mvn clean compile
```

REST API endpoints can be tested using Postman.

The frontend can be verified through purchase submission, form validation, successful response handling and purchase report generation.

The Jenkins pipeline also incorporates automated unit-test execution and SonarQube code-quality verification.

## Screenshots

**Home Screen**
<img width="1068" height="601" alt="image" src="https://github.com/user-attachments/assets/42230799-1e82-44b5-92de-796ead56d5d2" />


**Purchase Entry**
<img width="1068" height="601" alt="image" src="https://github.com/user-attachments/assets/58b049d5-7175-467c-8485-454c358de71d" />


**Purchase Success**
<img width="1068" height="601" alt="image" src="https://github.com/user-attachments/assets/5494d315-d146-41c3-b767-8a1772b84ad1" />


**Purchase Reports**
<img width="1068" height="601" alt="image" src="https://github.com/user-attachments/assets/d5651c9c-142a-49e4-a2a4-ea07d7f2fdfb" />


## Project Highlights

- Developed a microservices-based inventory management application using Java and Spring Boot.
- Implemented independent backend services for vendor, material and inventory operations.
- Integrated REST APIs with a React frontend.
- Managed persistent data using separate MySQL databases.
- Implemented purchase entry and reporting workflows.
- Integrated JUnit testing and SonarQube static code analysis into a Jenkins CI/CD pipeline.
- Automated build, code-quality verification and deployment stages through Jenkins.
- Used Apache Tomcat as the deployment target.

## Project Information

**Project:** Glory Textiles – Inventory Management System  
**Backend:** Java, Spring Boot  
**Frontend:** React.js  
**Database:** MySQL  
**Architecture:** Microservices  
**CI/CD:** Jenkins  
**Code Analysis:** SonarQube  
**Testing:** JUnit

A software engineering project focused on backend service development, REST API integration, database management, automated testing, static code analysis and CI/CD practices.

For Full-length documentation please checkout this link --- https://docs.google.com/document/d/1_4Ar4gJv2jmRXzR4XZX1r51EcaYz-iAB/edit?usp=sharing&ouid=114823274050037762797&rtpof=true&sd=true
