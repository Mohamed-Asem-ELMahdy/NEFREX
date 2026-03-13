# Database Seeding Guide

1. File location & Naming rules

All json files should exist in `seed_data` folder in the backend directory
Every file must start with a specific prefix and end with `.json`

| Target Model        | File Prefix        | Example                   |
|:--------------------|:-------------------|:--------------------------|
| **AcademicTerm**    | `academic_term`    | `academic_term_1.json`    |
| **MeasurementUnit** | `measurement_unit` | `measurement_unit_1.json` |
| **Criterion**       | `criterion`        | `criterion_1.json`        |
| **Capability**      | `capability`       | `capability_1.json`       |
| **KPI**             | `kpi`              | `kpi_1.json`              |
| **Observation**     | `observation`      | `observation_1.json`      |
You can find a sample of the required fields for each model in seed_data

2. How to Run the Script

A. Full Directory Scan: 

To seed the entire database at once, point the script to the folder containing your JSON files
The script will automatically sort the files and execute them in the strict dependency order listed in the table above.
```
python manage.py seed seed_data/
```
B. Single File Insertion:

If you only want to insert data from one specific file, point the script directly to that file. 
The script will read the prefix, route it to the correct model, and insert it.
```
python manage.py seed seed_data/kpi_performance.json 
```

