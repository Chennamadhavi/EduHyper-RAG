
"""
Global Configuration for EduHyperRAG System.
Handles environment variables, project paths and hyperparameters.
"""

import os
from pathlib import Path
from typing import Optional

from dotenv import load_dotenv
from pydantic import BaseModel, Field

# Determine project root
PROJECT_ROOT = Path(__file__).resolve().parent.parent

# Load .env from project root
load_dotenv(dotenv_path=PROJECT_ROOT / ".env", override=False)


class AppConfig(BaseModel):
    """Application configuration schema."""

    # Project paths
    project_root: Path = Field(default=PROJECT_ROOT)
    data_dir: Path = Field(default=PROJECT_ROOT / "data")
    raw_data_dir: Path = Field(default=PROJECT_ROOT / "data" / "raw")
    processed_data_dir: Path = Field(default=PROJECT_ROOT / "data" / "processed")
    chunks_data_dir: Path = Field(default=PROJECT_ROOT / "data" / "chunks")
    knowledge_base_dir: Path = Field(default=PROJECT_ROOT / "data" / "knowledge_base")

    # Database paths
    db_path: Path = Field(default=PROJECT_ROOT / "data" / "eduhyperrag.db")
    courses_data_dir: Path = Field(default=PROJECT_ROOT / "data" / "courses")

    # Chunking configuration
    default_chunk_size: int = Field(
        default=int(os.getenv("DEFAULT_CHUNK_SIZE", "1200"))
    )
    default_chunk_overlap: int = Field(
        default=int(os.getenv("DEFAULT_CHUNK_OVERLAP", "100"))
    )
    min_chunk_size: int = Field(default=100)

    # LLM configuration
    llm_api_key: Optional[str] = Field(
        default_factory=lambda: (
            os.getenv("GEMINI_API_KEY")
            or os.getenv("LLM_API_KEY")
            or ""
        )
    )

    llm_model_name: str = Field(
        default_factory=lambda: os.getenv(
            "LLM_MODEL_NAME", "gemini-2.5-flash"
        )
    )

    # Logging
    log_level: str = Field(
        default_factory=lambda: os.getenv("LOG_LEVEL", "INFO")
    )

    def ensure_directories(self) -> None:
        """Create required project directories."""
        for path in [
            self.data_dir,
            self.raw_data_dir,
            self.processed_data_dir,
            self.chunks_data_dir,
            self.knowledge_base_dir,
            self.courses_data_dir,
        ]:
            path.mkdir(parents=True, exist_ok=True)


# Global configuration instance
config = AppConfig()
config.ensure_directories()
