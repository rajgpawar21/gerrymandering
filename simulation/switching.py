"""Small, reproducible cell-level switching engine.

This is a graph-based prototype, not a national GIS pipeline. It expects already
classified eligible cells and explicit adjacent destination options.
"""
from __future__ import annotations
from dataclasses import dataclass
from typing import Mapping, Optional
import random

@dataclass(frozen=True)
class Cell:
    cell_id: str
    constituency: str
    layer: int                 # 1 = boundary, 2 = immediately inward
    destination: str
    registered: int
    turnout_rate: float
    support_rate: float        # support among valid votes if preference event occurs
    outer_gate: Optional[str] = None  # Layer-1 cell id required for a Layer-2 move

@dataclass(frozen=True)
class Rule:
    minimum_turnout: float = 0.50
    approval_threshold: float = 0.75
    preference_probability: float = 0.10

@dataclass(frozen=True)
class Outcome:
    cell_id: str
    switched: bool
    reason: str
    turnout: float
    approval: float


def evaluate_cell(cell: Cell, rule: Rule, rng: random.Random,
                  approved_outer: Mapping[str, bool] | None = None) -> Outcome:
    """Evaluate one cell; Layer 2 is gated by its named Layer-1 cell."""
    approved_outer = approved_outer or {}
    if cell.layer not in (1, 2):
        return Outcome(cell.cell_id, False, "interior_ineligible", 0.0, 0.0)
    if cell.layer == 2 and not approved_outer.get(cell.outer_gate or "", False):
        return Outcome(cell.cell_id, False, "outer_layer_not_approved", 0.0, 0.0)
    if not 0 <= rule.preference_probability <= 1:
        raise ValueError("preference_probability must be between 0 and 1")
    if not 0 <= rule.minimum_turnout <= 1 or not 0 <= rule.approval_threshold <= 1:
        raise ValueError("turnout and approval thresholds must be between 0 and 1")
    if cell.registered < 0 or not 0 <= cell.turnout_rate <= 1 or not 0 <= cell.support_rate <= 1:
        raise ValueError("invalid electorate or vote-rate input")
    if rng.random() >= rule.preference_probability:
        return Outcome(cell.cell_id, False, "no_preference_event", 0.0, 0.0)
    turnout = cell.turnout_rate
    if turnout < rule.minimum_turnout:
        return Outcome(cell.cell_id, False, "turnout_below_minimum", turnout, 0.0)
    approval = cell.support_rate
    if approval < rule.approval_threshold:
        return Outcome(cell.cell_id, False, "approval_below_threshold", turnout, approval)
    return Outcome(cell.cell_id, True, "approved", turnout, approval)


def run_cycle(cells: list[Cell], rule: Rule, seed: int) -> list[Outcome]:
    """Evaluate Layer 1 first, then conditionally evaluate Layer 2."""
    rng = random.Random(seed)
    results: dict[str, Outcome] = {}
    for cell in cells:
        if cell.layer == 1:
            results[cell.cell_id] = evaluate_cell(cell, rule, rng)
    approved = {cid: out.switched for cid, out in results.items()}
    for cell in cells:
        if cell.layer == 2:
            results[cell.cell_id] = evaluate_cell(cell, rule, rng, approved)
    return [results[c.cell_id] for c in cells]
