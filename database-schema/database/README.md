# Database Testing

## How to run database test

### Prerequisites

* PostgreSQL installed.
* Access to a PostgreSQL user with permission to create databases and schemas

1. Create a test database:

    ```BASH
    CREATE DATABASE database_schema_test;
    ```

2. Run the database schema

    ```BASH
    psql -d database_schema_test -f /${PROJECT_DIRECTORY}/database/schema.sql
    ```

   * replace ${PROJECT_DIRECTORY} with the actual directory
  
3. Run Test Script

   ```BASH
    psql -d database_schema_test -f /${PROJECT_DIRECTORY}/database/test/tests.sql
   ```

* To Clear database tables

    ```BASH
    psql -d database_schema_test -f /${PROJECT_DIRECTORY}/database/clear_tables.sql
    ```
