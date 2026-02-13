CREATE OR REPLACE FUNCTION drop_all_tables(p_schema TEXT DEFAULT 'public')
RETURNS TEXT as $$
DECLARE
   query_text TEXT;
BEGIN
    SELECT INTO query_text
        string_agg(
            format('DROP TABLE IF EXISTS %I.%I CASCADE', schemaname, tablename),
            '; '
        )
    FROM pg_tables
    WHERE schemaname = p_schema;

    IF query_text IS NOT NULL THEN
       EXECUTE query_text;
       RETURN 'ALL TABLES DROPPED';
    ELSE
       RETURN 'NO TABLES FOUND';
    END IF;
END;
$$ LANGUAGE plpgsql;

-- To execute:
SELECT drop_all_tables();