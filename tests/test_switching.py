import random
from simulation.switching import Cell, Rule, evaluate_cell, run_cycle

def test_layer_two_blocked_without_outer_approval():
    c = Cell("inner", "A", 2, "B", 100, 0.9, 0.99, "outer")
    out = evaluate_cell(c, Rule(preference_probability=1), random.Random(1), {})
    assert not out.switched
    assert out.reason == "outer_layer_not_approved"

def test_turnout_gate_blocks_switch():
    c = Cell("edge", "A", 1, "B", 100, 0.49, 0.99)
    out = evaluate_cell(c, Rule(preference_probability=1), random.Random(1))
    assert not out.switched
    assert out.reason == "turnout_below_minimum"

def test_approval_threshold_blocks_switch():
    c = Cell("edge", "A", 1, "B", 100, 0.8, 0.74)
    out = evaluate_cell(c, Rule(preference_probability=1), random.Random(1))
    assert not out.switched
    assert out.reason == "approval_below_threshold"

def test_reproducible_cycle():
    cells = [Cell("outer", "A", 1, "B", 100, 0.8, 0.9),
             Cell("inner", "A", 2, "B", 100, 0.8, 0.9, "outer")]
    assert run_cycle(cells, Rule(preference_probability=0.5), 42) == run_cycle(cells, Rule(preference_probability=0.5), 42)

def test_interior_cell_never_switches():
    c = Cell("inside", "A", 0, "B", 100, 1, 1)
    out = evaluate_cell(c, Rule(preference_probability=1), random.Random(2))
    assert not out.switched
    assert out.reason == "interior_ineligible"
