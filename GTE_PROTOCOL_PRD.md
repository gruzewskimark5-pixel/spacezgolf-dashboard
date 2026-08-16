# GTE Protocol: Technical Specification & PRD

## 1. System Architecture & Infrastructure

The GTE Protocol is designed to be a high-throughput, horizontally scalable data pipeline.

**Core Topologies:**
*   **Activity Ingestion:** REST APIs parsing incoming hardware/software telemetry.
*   **Message Bus:** Apache Kafka for decoupled, replayable event streaming (`activity.raw` → `activity.scored`).
*   **Microservices (Stateless Compute):**
    *   `Normalizer Service`: standardizes raw data.
    *   `Baseline Engine`: calculates adaptive user baselines.
    *   `Anti-Cheat Engine`: detects anomalies and assigns integrity scores.
    *   `Scoring Engine`: applies the GTE v2 algorithmic formula.
*   **Storage Layers:**
    *   **PostgreSQL:** The immutable Ledger (users, raw activities, verified scores).
    *   **Redis:** High-speed sorted sets for Leaderboards and Rank Deltas.
    *   **Object Storage (S3):** Cold storage for large blobs (GPS traces, raw HR series).
    *   **Neo4j (Optional):** Graph database for managing the "Rivals" network structure.

## 2. Data Contracts & Schemas

**Kafka Event Flow:**
1.  `activity.raw`: `{ "user_id": UUID, "timestamp": ISO8601, "payload": { ...raw_telemetry } }`
2.  `activity.normalized`: `{ "user_id": UUID, "metrics": { "pace": Float, "hr_avg": Int } }`
3.  `activity.verified`: `{ "activity_id": UUID, "integrity_score": Float, "flags": [String] }`
4.  `activity.scored`: `{ "activity_id": UUID, "gte_score": Float, "breakdown": { ... } }`

**PostgreSQL Score Ledger:**
```sql
CREATE TABLE score_ledger (
    id UUID PRIMARY KEY,
    user_id UUID REFERENCES users(id),
    activity_id UUID,
    gte_score NUMERIC(10, 4),
    integrity_score NUMERIC(5, 4),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);
```

**Neo4j Rivals Graph:**
```cypher
MATCH (u1:User {id: $userId})
MATCH (u2:User)
WHERE u1.weekly_score ≈ u2.weekly_score
CREATE (u1)-[:RIVAL {formed_at: datetime()}]->(u2)
```

## 3. UX Flows & Real-Time Feedback Layer

**Score Animation (Client-Side):**
*   **State:** "Analyzing performance..."
*   **Reveal:** `countUp(0, finalScore, { duration: 1500, easing: 'easeOutCubic' })`
*   **Breakdown:** Incrementally reveal sub-scores (Intensity, Consistency, Integrity).

**Rank Shift & Rivals Engine (WebSocket Events):**
*   **Payload structure for UX Engine:**
```json
{
  "event_type": "RANK_SHIFT",
  "data": {
    "delta": "+3",
    "message": "You passed Alex",
    "rival_id": "alex-uuid"
  }
}
```
*   **Rival Pulse:** Trigger UI flash when `event_type === "RIVAL_ACTIVITY_LOGGED"`.
*   **Streak Mechanics:** If time since last activity > 23 hours, trigger "Loss Aversion Warning" (`event_type: "STREAK_AT_RISK"`).

---
*Built for the global performance economy.*
