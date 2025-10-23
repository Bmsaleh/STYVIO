from fastapi import FastAPI
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
import random

app = FastAPI(title="Stylvio Reco Service")

class RankRequest(BaseModel):
    userId: Optional[str] = None
    sessionId: Optional[str] = None
    candidateIds: Optional[List[str]] = None
    context: Optional[Dict[str, Any]] = None

class RankResponse(BaseModel):
    productIds: List[str]
    reasons: List[str]

@app.post("/rank", response_model=RankResponse)
async def rank(req: RankRequest):
    candidates = req.candidateIds or []
    # Hybrid mock: if no candidates, fabricate some surrogate IDs
    if not candidates:
        candidates = [f"mock{i}" for i in range(1, 50)]
    # Random score + rule placeholders
    scored = []
    for cid in candidates:
        score = random.random()
        # rules: prefer lower price in context, style overlap
        if req.context and "preferredStyle" in req.context:
            if random.random() > 0.5:
                score += 0.2
        scored.append((cid, score))
    scored.sort(key=lambda x: x[1], reverse=True)
    top = [cid for cid, _ in scored[: max(12, min(24, len(scored)) )]]
    reasons = ["size match", "similar to viewed", "within budget", "style overlap"]
    return RankResponse(productIds=top, reasons=reasons)

@app.get("/similar")
async def similar(productId: str) -> List[str]:
    random.seed(hash(productId) % 10_000)
    return [f"sim-{productId}-{i}" for i in range(8)]
