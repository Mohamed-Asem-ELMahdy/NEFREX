CREATE OR REPLACE FUNCTION test.get_kpi_ratio(numerator TEXT, denominator TEXT)
RETURNS numeric AS $$
DECLARE kpi_result NUMERIC;
BEGIN


    SELECT
        COALESCE(SUM(value) FILTER (WHERE variable_name = numerator), 0) /
        NULLIF(SUM(value) FILTER (WHERE variable_name = denominator), 0)
    INTO kpi_result
    FROM public.observation;

    RETURN kpi_result;
END;

$$
LANGUAGE plpgsql;
DO $$
    DECLARE
        result numeric;
BEGIN

    DELETE FROM public.observation
    WHERE variable_name IN ('NUM_OF_STUDENTS', 'NUM_OF_PROFESSORS');


    INSERT INTO kpi(code, name, formula) VALUES ('KPI-01', 'ratio of students to professors', 'number of students / number of professors');

    INSERT INTO observation(variable_name, value, period_start)
    VALUES('NUM_OF_STUDENTS', 20, CURRENT_DATE);

    INSERT INTO observation(variable_name, value, period_start)
    VALUES('NUM_OF_PROFESSORS', 5, CURRENT_DATE);


    result := test.get_kpi_ratio('NUM_OF_STUDENTS', 'NUM_OF_PROFESSORS');

    IF result <> 4 THEN
        RAISE EXCEPTION 'Test Failed: Expected 4, got %', result;
    ELSE
        RAISE NOTICE 'Test Passed: Result is %', result;
    END IF;
ROLLBACK;
END;
$$