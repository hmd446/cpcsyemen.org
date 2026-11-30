"""Entry point to run the CPCS Digital Monitoring Platform.

Usage (from repo root, with .venv activated):
    python monitor/run.py
Then open http://localhost:8000
"""

import os
import sys

# Ensure the repository root is on sys.path so `monitor.app` imports
# correctly regardless of how the script is invoked.
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
if ROOT not in sys.path:
    sys.path.insert(0, ROOT)

import uvicorn

if __name__ == "__main__":
    uvicorn.run("monitor.app:app", host="0.0.0.0", port=8000, reload=True)
