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
        term_id uuid;
BEGIN

    DELETE FROM public.observation
    WHERE variable_name IN ('NUM_OF_STUDENTS', 'NUM_OF_PROFESSORS');

    INSERT INTO academic_term(name_en, start_date, end_date)
    VALUES ('FALL 2025', CURRENT_DATE, CURRENT_DATE)
    RETURNING id INTO term_id;

    INSERT INTO kpi(code, name_en, formula_en) VALUES ('KPI-01', 'ratioof students to professors', 'number_of_students / number_of_professors');

    INSERT INTO observation(variable_name, value, academic_term_id)
    VALUES('NUM_OF_STUDENTS', 20, term_id);

    INSERT INTO observation(variable_name, value, academic_term_id)
    VALUES('NUM_OF_PROFESSORS', 5, term_id);


    result := test.get_kpi_ratio('NUM_OF_STUDENTS', 'NUM_OF_PROFESSORS');

    IF result <> 4 THEN
        RAISE EXCEPTION 'Test Failed: Expected 4, got %', result;
    ELSE
        RAISE NOTICE 'Test Passed: Result is %', result;
    END IF;
ROLLBACK;
END;
$$