# 数据库 ER 图

```mermaid
erDiagram
  User ||--o{ Build : creates
  User ||--o{ Comment : writes
  User ||--o{ Like : likes
  User ||--o{ Favorite : favorites
  User ||--o{ AiRecommendation : requests
  User ||--o{ Follow : follows
  Part ||--o{ PriceOffer : has
  Part ||--o{ BuildItem : selected
  Build ||--o{ BuildItem : contains
  Build ||--o{ Comment : receives
  Build ||--o{ Like : receives
  Build ||--o{ Favorite : receives
  Part ||--o{ CompatibilityRule : recommends

  User {
    string id PK
    string name
    string email
    string avatarUrl
    string role
  }

  Part {
    string id PK
    string sku
    string category
    string brand
    string name
    json specs
    int basePriceCny
  }

  PriceOffer {
    string id PK
    string partId FK
    string merchant
    int priceCny
    string url
    bool inStock
  }

  Build {
    string id PK
    string userId FK
    string title
    string visibility
    int totalPriceCny
    json performance
    json compatibility
  }

  BuildItem {
    string id PK
    string buildId FK
    string partId FK
    string category
    int quantity
    int priceCny
  }

  CompatibilityRule {
    string id PK
    string code
    string severity
    string sourceCategory
    string targetCategory
    json expression
  }

  AiRecommendation {
    string id PK
    string userId FK
    string prompt
    int budgetCny
    json result
    string modelProvider
  }
```
