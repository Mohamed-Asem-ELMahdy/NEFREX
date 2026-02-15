"""
Logging configuration utilities for Django project.
Ensures log directories exist before logging starts.
"""

from pathlib import Path


def setup_logging_directories(base_dir: Path) -> dict:
    """
    Create logging directories and return paths.

    Args:
        base_dir: Django BASE_DIR path

    Returns:
        Dictionary with log file paths
    """
    # Create logs directory structure
    logs_dir = base_dir / 'logs'
    logs_dir.mkdir(exist_ok=True)

    # Create subdirectories for different log types
    (logs_dir / 'django').mkdir(exist_ok=True)
    (logs_dir / 'database').mkdir(exist_ok=True)
    (logs_dir / 'application').mkdir(exist_ok=True)

    # Return paths for log files
    return {
        'debug': str(logs_dir / 'django' / 'debug.log'),
        'info': str(logs_dir / 'django' / 'info.log'),
        'warning': str(logs_dir / 'django' / 'warning.log'),
        'error': str(logs_dir / 'django' / 'error.log'),
        'database': str(logs_dir / 'database' / 'queries.log'),
        'application': str(logs_dir / 'application' / 'app.log'),
    }
