# Yoga Center ER Diagram

This document contains the Entity-Relationship (ER) diagram for the Yoga Class Subscription Tracking System.

## ER Diagram

```mermaid
erDiagram
    MEMBER ||--o{ ATTENDANCE : "has"
    MEMBER ||--o{ PAYMENT : "makes"
    YOGA_CLASS ||--o{ ATTENDANCE : "recorded_in"
    YOGA_CLASS ||--o{ SCHEDULE : "scheduled_in"

    MEMBER {
        Long id PK
        String name
        String email
        String phone
        String status
        String membershipType
        LocalDate joinDate
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }

    YOGA_CLASS {
        Long id PK
        String name
        String time
        String instructor
        Integer capacity
        Integer enrolled
        String type
        LocalDateTime createdAt
        LocalDateTime updatedAt
    }

    ATTENDANCE {
        Long id PK
        Long member_id FK
        Long class_id FK
        LocalDate attendanceDate
        String status
        LocalDateTime checkInTime
    }

    PAYMENT {
        Long id PK
        Long member_id FK
        BigDecimal amount
        String plan
        String method
        String status
        LocalDate paymentDate
        LocalDateTime createdAt
    }

    SCHEDULE {
        Long id PK
        Long class_id FK
        String dayOfWeek
        String room
    }

    USER {
        Long id PK
        String username
        String password
        String email
        String role
        LocalDateTime createdAt
    }

    AUDIT_LOG {
        Long id PK
        String action
        String username
        String details
        LocalDateTime timestamp
    }
```

## Entity Descriptions

- **MEMBER**: Stores information about individuals enrolled in yoga classes.
- **YOGA_CLASS**: Contains details about the various yoga classes offered.
- **ATTENDANCE**: Tracks the attendance of members for specific classes.
- **PAYMENT**: Records financial transactions, including membership fees.
- **SCHEDULE**: Defines the weekly schedule for yoga classes.
- **USER**: System users (e.g., Admins) with access to the dashboard.
- **AUDIT_LOG**: Logs administrative actions for security and tracking.
