CREATE OR REPLACE FUNCTION test.get_kpi_ratio(kpi_code TEXT)
RETURNS numeric AS $$
DECLARE kpi_result NUMERIC;
BEGIN


    SELECT
        SUM(value) FILTER (WHERE raw_data = 'number of students') /
        SUM(value) FILTER (WHERE raw_data = 'number of professors')
    INTO kpi_result
    FROM observation o
    JOIN kpi k ON k.id = o.kpi_id
    WHERE k.code = 'KPI-01';

    SELECT
        SUM(value) FILTER (WHERE raw_data = 'number of students') /
        SUM(value) FILTER (WHERE raw_data = 'number of professors')
    INTO kpi_result
    FROM public.observation o
    JOIN public.kpi k ON k.id = o.kpi_id
    WHERE k.code = kpi_code;

    RETURN kpi_result;
END;

$$
LANGUAGE plpgsql;
DO $$
    DECLARE
        result numeric;
BEGIN

    DELETE FROM public.observation o
    USING public.kpi k
    WHERE o.kpi_id = k.id
      AND k.code = 'KPI-01';

    DELETE FROM public.kpi WHERE code = 'KPI-01';

    INSERT INTO kpi(code, name, formula) VALUES ('KPI-01', 'ratio of students to professors', 'number of students / number of professors');

    INSERT INTO observation(kpi_id, value, raw_data)
    select k.id, 20, 'number of students'
        FROM kpi AS k
        WHERE k.code = 'KPI-01';

    INSERT INTO observation(kpi_id, value, raw_data)
    SELECT k.id, 5, 'number of professors'
        FROM kpi AS k
        WHERE k.code = 'KPI-01';

    SELECT INTO result test.get_kpi_ratio('KPI-01');

    assert result =4, 'Wrong result';
ROLLBACK;
END;
$$