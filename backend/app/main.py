import asyncio
from datetime import datetime, timezone, timedelta
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from contextlib import asynccontextmanager
import logging

from app.core.config import settings
from app.db.database import engine, Base
from app.api.routes import router

logger = logging.getLogger("altheian.scheduler")

async def schedule_daily_gdelt_scan():
    """
    Schedules and executes GDELT Bangladesh news scan once daily at 7:00 AM Dhaka Time (01:00 UTC).
    """
    while True:
        try:
            now_utc = datetime.now(timezone.utc)
            # Target 01:00:00 UTC (which is 07:00:00 AM BST / Dhaka Time UTC+6)
            target_utc = now_utc.replace(hour=1, minute=0, second=0, microsecond=0)
            if now_utc >= target_utc:
                target_utc += timedelta(days=1)
                
            wait_seconds = (target_utc - now_utc).total_seconds()
            target_dhaka_str = (target_utc + timedelta(hours=6)).strftime('%Y-%m-%d %I:%M:%S %p')
            logger.info(f"[Scheduler] Next daily GDELT Bangladesh scan scheduled for {target_dhaka_str} Dhaka Time (in {wait_seconds:.0f} seconds)")

            await asyncio.sleep(wait_seconds)

            logger.info("[Scheduler] 7:00 AM Dhaka Time reached! Triggering daily GDELT Bangladesh news scan...")
            from app.api.routes import run_gdelt_ingestion_task
            await run_gdelt_ingestion_task()
            logger.info("[Scheduler] Daily GDELT Bangladesh news scan completed successfully!")
        except asyncio.CancelledError:
            break
        except Exception as e:
            logger.error(f"[Scheduler] Error during daily GDELT Bangladesh scan: {e}")
            await asyncio.sleep(60) # Wait a minute before retrying

@asynccontextmanager
async def lifespan(app: FastAPI):
    # Initialize database tables on startup
    async with engine.begin() as conn:
        await conn.run_sync(Base.metadata.create_all)
        
    # Start the daily 7:00 AM Dhaka Time GDELT scanner
    scheduler_task = asyncio.create_task(schedule_daily_gdelt_scan())
    yield
    scheduler_task.cancel()
    await engine.dispose()

app = FastAPI(
    title=settings.PROJECT_NAME,
    version=settings.VERSION,
    lifespan=lifespan
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"], # Allow local and cloud frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

app.include_router(router, prefix=settings.API_V1_STR)

@app.get("/health")
async def health_check():
    return {"status": "healthy", "service": "Altheian Backend"}
