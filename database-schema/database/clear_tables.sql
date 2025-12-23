CREATE OR REPLACE FUNCTION truncate_all_tables(p_schema TEXT DEFAULT 'public')
RETURNS TEXT as $$
DECLARE
   query_text TEXT;
BEGIN
    SELECT INTO query_text
        string_agg(
            format('TRUNCATE TABLE %I.%I CASCADE', schemaname, tablename),
            ';'
        )
    FROM pg_tables
    WHERE schemaname = p_schema;
    IF query_text IS NOT NULL THEN
       EXECUTE query_text;
   END IF;
   RETURN 'TABLES CLEARED';
END;
$$ LANGUAGE plpgsql;

select truncate_all_tables();

