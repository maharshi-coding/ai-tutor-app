"""Shared pytest session setup for the backend test suite.

The API tests use file-backed SQLite databases (see the DATABASE_URL defaults
set in the individual test modules). Remove any stale database left by a
previous run *before* the app's SQLAlchemy engine connects, so tests such as
user registration always start from a clean, isolated schema and the suite
stays re-runnable without leftover local state.
"""

from pathlib import Path

# conftest.py is imported by pytest before any test module, i.e. before
# app.database creates the engine and the first CREATE TABLE runs.
for _stale_db in ("test_ai_tutor.db", "test_mobile.db", "test.db"):
    try:
        Path(_stale_db).unlink()
    except FileNotFoundError:
        pass
