# ERD

```mermaid
erDiagram
  admins ||--o{ animals : verifies
  admins ||--o{ rescue_tasks : creates
  users ||--o{ animals : creates
  users ||--o{ animal_sightings : reports
  users ||--o{ reports : submits
  users ||--o{ animal_followers : follows
  users ||--o{ rescue_tasks : assignee
  users ||--o{ community_posts : authors
  animals ||--o{ animal_sightings : has
  animals ||--o{ animal_followers : watched_by
  animals ||--o{ rescue_tasks : has
  animals ||--o{ community_posts : referenced
  rescue_tasks ||--o{ task_members : has
  rescue_tasks ||--o{ community_posts : referenced
  rescue_tasks ||--o{ attachments : uses
  animals ||--o{ attachments : uses
  users ||--o{ attachments : uses
  admins ||--o{ audit_logs : writes
  users ||--o{ audit_logs : writes
```
